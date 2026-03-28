'use client';

import { motion } from 'framer-motion';
import { Package, ChevronLeft, MapPin, Calendar, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const orders = [
    { id: 'AE-94821', date: 'March 15, 2024', total: 1148, status: 'Shipped', items: 2 },
    { id: 'AE-82033', date: 'February 28, 2024', total: 42, status: 'Delivered', items: 1 }
  ];

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-4xl mx-auto min-h-screen">
      <Link href="/profile" className="flex items-center gap-2 text-aether-muted hover:text-aether-primary transition-all uppercase-tracked text-xs font-bold">
        <ChevronLeft size={16} /> Back to Profile
      </Link>

      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-bold text-aether-primary font-serif italic">My Orders</h1>
        <p className="text-aether-muted max-w-xl leading-relaxed">Track your curated deliveries and atmospheric essentials.</p>
      </div>

      <div className="flex flex-col gap-6">
        {orders.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-card shadow-soft border border-aether-muted/10 flex flex-col md:flex-row justify-between gap-8 group hover:shadow-lg transition-all"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-aether-badge rounded-xl text-aether-primary">
                  <Package size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-aether-muted uppercase-tracked">Order ID</span>
                  <span className="font-bold text-lg text-aether-primary font-serif">{order.id}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-4">
                <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-xs text-aether-muted"><Calendar size={12} /> Date</span>
                  <span className="text-sm font-medium">{order.date}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-xs text-aether-muted"><MapPin size={12} /> Status</span>
                  <span className={order.status === 'Shipped' ? 'text-sm font-bold text-blue-500' : 'text-sm font-bold text-emerald-500'}>
                    {order.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between items-end gap-6 text-right">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-aether-muted uppercase-tracked">Total Value</span>
                <span className="text-2xl font-bold text-aether-primary">$ {order.total.toFixed(2)}</span>
                <span className="text-[10px] text-aether-muted uppercase-tracked">{order.items} Items Included</span>
              </div>
              <button className="flex items-center gap-2 bg-aether-badge text-aether-primary px-6 py-3 rounded-pill text-xs font-bold uppercase-tracked hover:bg-aether-primary hover:text-white transition-all">
                Track Package <ExternalLink size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
