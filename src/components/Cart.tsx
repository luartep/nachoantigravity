import React, { useState } from 'react';
import { X, ShoppingCart, Trash2 } from 'lucide-react';

export interface CartItem {
  id: string; // unique id for the cart item, not just the product id (since we can have same product with diff notes)
  productId: string;
  nombre: string;
  precio: number;
  cantidad: number;
  nota: string;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onUpdateNote: (id: string, note: string) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ items, onUpdateQuantity, onUpdateNote, onRemove }: CartProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [deliveryType, setDeliveryType] = useState<'retiro' | 'delivery'>('retiro');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Transferencia' | 'Efectivo' | 'Tarjeta'>('Transferencia');

  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const itemCount = items.reduce((acc, item) => acc + item.cantidad, 0);

  if (itemCount === 0) return null;

  const handleCheckout = () => {
    if (deliveryType === 'delivery' && !address.trim()) {
      alert("Por favor, ingresa tu dirección para el delivery.");
      return;
    }

    let message = `👋 *¡Hola! Me gustaría realizar el siguiente pedido en La Pica del Nacho:*\n\n`;
    message += `==============================\n`;
    
    items.forEach(item => {
      message += `- *${item.cantidad}x ${item.nombre}* ($${(item.precio * item.cantidad).toLocaleString('es-CL')})\n`;
      if (item.nota) {
        message += `  *Nota:* ${item.nota}\n`;
      }
    });
    
    message += `==============================\n\n`;
    message += `*Detalles de Entrega:*\n`;
    message += `- *Tipo:* ${deliveryType === 'delivery' ? 'Delivery' : 'Retiro en local'}\n`;
    if (deliveryType === 'delivery') {
      message += `- *Dirección:* ${address}\n`;
      message += `- *Costo de envío:* Por confirmar en el chat.\n`;
    }
    
    message += `\n*Detalles de Pago:*\n`;
    message += `- *Método elegido:* ${paymentMethod}\n\n`;
    message += `*Total Productos:* $${total.toLocaleString('es-CL')}\n`;
    if (deliveryType === 'delivery') {
      message += `*(El total no incluye el costo de envío)*`;
    }

    const whatsappNumber = "56948140092";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating Bar */}
      {!isOpen && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 z-40">
          <button 
            onClick={() => setIsOpen(true)}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl flex justify-between items-center transition-all"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span>Ver Pedido ({itemCount})</span>
            </div>
            <span>${total.toLocaleString('es-CL')}</span>
          </button>
        </div>
      )}

      {/* Cart Modal / Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end max-w-md mx-auto">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          
          <div className="bg-neutral-900 rounded-t-3xl border-t border-neutral-800 p-6 relative flex flex-col max-h-[90vh]">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 bg-neutral-800 rounded-full text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-6">Tu Pedido</h2>

            <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 mb-6">
              {items.map(item => (
                <div key={item.id} className="bg-neutral-800/50 p-4 rounded-xl border border-neutral-700">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-neutral-100 flex-1">{item.nombre}</h3>
                    <p className="font-bold text-orange-500 ml-4">${(item.precio * item.cantidad).toLocaleString('es-CL')}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center bg-neutral-900 rounded-lg overflow-hidden border border-neutral-700">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-3 py-1 text-neutral-300 hover:bg-neutral-800 font-bold">-</button>
                      <span className="px-2 text-sm font-semibold">{item.cantidad}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-3 py-1 text-neutral-300 hover:bg-neutral-800 font-bold">+</button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-300 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input 
                    type="text"
                    placeholder="Notas (ej: Sin tomate, salsa aparte)"
                    value={item.nota}
                    onChange={(e) => onUpdateNote(item.id, e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              ))}

              <div className="pt-4 border-t border-neutral-800 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">Logística</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setDeliveryType('retiro')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${deliveryType === 'retiro' ? 'bg-orange-600 border-orange-500 text-white' : 'bg-neutral-800 border-neutral-700 text-neutral-400'}`}
                    >
                      Retiro en Local
                    </button>
                    <button 
                      onClick={() => setDeliveryType('delivery')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${deliveryType === 'delivery' ? 'bg-orange-600 border-orange-500 text-white' : 'bg-neutral-800 border-neutral-700 text-neutral-400'}`}
                    >
                      Delivery
                    </button>
                  </div>
                </div>

                {deliveryType === 'delivery' && (
                  <div className="animate-in fade-in slide-in-from-top-2">
                    <textarea 
                      placeholder="Dirección exacta y referencias"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-orange-500 min-h-[80px]"
                    />
                    <p className="text-xs text-orange-400 mt-1 italic">*(Costo de envío por confirmar vía WhatsApp)*</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold text-neutral-400 mb-2 uppercase tracking-wider">Método de Pago</h3>
                  <div className="flex gap-2">
                    {['Transferencia', 'Efectivo', 'Tarjeta'].map((method) => (
                      <button 
                        key={method}
                        onClick={() => setPaymentMethod(method as any)}
                        className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-colors ${paymentMethod === method ? 'bg-orange-600 border-orange-500 text-white' : 'bg-neutral-800 border-neutral-700 text-neutral-400'}`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800">
              <div className="flex justify-between items-end mb-4">
                <span className="text-neutral-400 font-medium">Total Productos</span>
                <span className="text-3xl font-bold text-white">${total.toLocaleString('es-CL')}</span>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-2xl flex justify-center items-center gap-2 transition-transform active:scale-95"
              >
                Pedir por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
