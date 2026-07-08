/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, ShoppingBag, Plus, Minus, Trash2, X, Send, Sparkles, AlertCircle, Phone, Mail, CheckCircle, MessageSquare } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';
import { Tilt3D } from '../components/Tilt3D';
import { Text3D } from '../components/Text3D';
import { ScrollPop } from '../components/ScrollPop';

export const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [tray, setTray] = useState<{ [id: string]: number }>(() => {
    try {
      const saved = localStorage.getItem('crunch-tray');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [isTrayOpen, setIsTrayOpen] = useState(false);

  // Sync tray to localStorage and dispatch custom event
  useEffect(() => {
    try {
      localStorage.setItem('crunch-tray', JSON.stringify(tray));
    } catch (e) {
      console.error(e);
    }
    const count = (Object.values(tray) as number[]).reduce((sum, qty) => sum + qty, 0);
    window.dispatchEvent(new CustomEvent('crunch-tray-updated', {
      detail: { count }
    }));
  }, [tray]);
  
  // Custom user details for WhatsApp message
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderType, setOrderType] = useState<'delivery' | 'takeaway'>('takeaway');

  // Contact Modal States
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order Query',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const categories = [
    { id: 'all', label: 'ALL CRUNCH' },
    { id: 'loaded', label: 'LOADED FRIES' },
    { id: 'classics', label: 'PLAIN & SAUCY' },
    { id: 'sides', label: 'SIDES & WRAPS' },
    { id: 'sauces', label: 'SAUCES & MASALAS' },
  ];

  // Filter items based on active tab
  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Order Tray logic
  const handleAddToTray = (itemId: string) => {
    setTray((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const handleRemoveOne = (itemId: string) => {
    setTray((prev) => {
      const currentQty = prev[itemId] || 0;
      if (currentQty <= 1) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return {
        ...prev,
        [itemId]: currentQty - 1,
      };
    });
  };

  const handleTrashItem = (itemId: string) => {
    setTray((prev) => {
      const updated = { ...prev };
      delete updated[itemId];
      return updated;
    });
  };

  // Calculate stats
  const trayItemsDetails = useMemo(() => {
    return Object.keys(tray).map((id) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return {
        item,
        quantity: tray[id],
        totalPrice: item ? item.price * tray[id] : 0,
      };
    }).filter((t) => t.item !== undefined) as { item: MenuItem; quantity: number; totalPrice: number }[];
  }, [tray]);

  const trayTotal = useMemo(() => {
    return trayItemsDetails.reduce((sum, current) => sum + current.totalPrice, 0);
  }, [trayItemsDetails]);

  const trayItemsCount = useMemo(() => {
    return (Object.values(tray) as number[]).reduce((sum, current) => sum + current, 0);
  }, [tray]);

  // Dynamic message generator for the contact modal prefilled text
  const handleOpenContactModal = () => {
    let prefilledMessage = '';
    if (trayItemsDetails.length > 0) {
      prefilledMessage = `Veeray! I'd like to place an order for the following items:\n`;
      trayItemsDetails.forEach((entry) => {
        prefilledMessage += `- ${entry.item.name} (x${entry.quantity}) - Rs. ${entry.totalPrice}\n`;
      });
      prefilledMessage += `\n💰 Total Bill: Rs. ${trayTotal}\n\nPlease prepare my order. My name is [Your Name] and my phone is [Your Phone]!`;
    } else {
      prefilledMessage = `Hi Five Fries! I'm browsing your incredible menu and would love to place a custom order for some fresh, double-fried crispy loaded russets! Please guide me on how to order.`;
    }

    setContactForm({
      name: '',
      email: '',
      phone: '',
      subject: 'Order Query',
      message: prefilledMessage
    });
    setContactSubmitted(false);
    setIsContactModalOpen(true);
  };

  const handleContactFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    // Simulate sending, show success animation
    setContactSubmitted(true);
    setTimeout(() => {
      setIsContactModalOpen(false);
      setContactSubmitted(false);
    }, 3500);
  };

  const handleSendWhatsAppFromModal = () => {
    if (!contactForm.message) return;
    const brandPhone = '923334264333';
    let fullMsg = `🍟 *FIVE FRIES - PRE-FILLED ORDER INQUIRY* 🍟\n`;
    fullMsg += `=========================\n\n`;
    if (contactForm.name) {
      fullMsg += `👤 *Customer:* ${contactForm.name}\n`;
    }
    if (contactForm.phone) {
      fullMsg += `📞 *Phone:* ${contactForm.phone}\n`;
    }
    if (contactForm.email) {
      fullMsg += `✉️ *Email:* ${contactForm.email}\n`;
    }
    fullMsg += `\n💬 *Inquiry Message:*\n${contactForm.message}\n`;
    fullMsg += `\n=========================\n`;
    fullMsg += `_Sent from Five Fries Interactive Web Portal._ 💛`;

    const encodedText = encodeURIComponent(fullMsg);
    const whatsappUrl = `https://wa.me/${brandPhone}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  // Spice meter renderer
  const renderSpiceLevel = (level?: number) => {
    if (level === undefined || level === 0) return null;
    const flames = Array.from({ length: level }, (_, i) => i);
    return (
      <div className="flex items-center gap-0.5 text-accent-fire">
        {flames.map((f) => (
          <Flame key={f} size={13} className="fill-current" />
        ))}
        <span className="text-[10px] font-mono font-bold tracking-wider ml-1 uppercase">
          {level === 3 ? 'HOT!' : 'SPICY'}
        </span>
      </div>
    );
  };

  // Build beautiful plain text message and open WhatsApp
  const handleSendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (trayItemsDetails.length === 0) return;

    const brandPhone = '923334264333'; // Real phone number
    
    let message = `🍟 *FIVE FRIES - NEW ORDER* 🍟\n`;
    message += `=========================\n\n`;
    message += `👤 *Customer Details:*\n`;
    message += `• *Name:* ${customerName || 'Hungry Lahori'}\n`;
    message += `• *Order Type:* ${orderType.toUpperCase()}\n`;
    if (orderType === 'delivery') {
      message += `• *Address:* ${deliveryAddress || 'DHA Lahore'}\n`;
    }
    message += `\n📦 *Order Details:*\n`;
    
    trayItemsDetails.forEach((entry, idx) => {
      message += `${idx + 1}. *${entry.item.name}* (x${entry.quantity}) - Rs. ${entry.totalPrice}\n`;
    });
    
    message += `\n-------------------------\n`;
    message += `💰 *Total Bill:* Rs. ${trayTotal}\n`;
    message += `=========================\n\n`;
    message += `_Sent from Five Fries Interactive Web Portal. Please confirm this order!_ 💛`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${brandPhone}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-bg-primary text-text-primary py-12 px-4 relative">
      
      {/* Background ambient accents */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-accent-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-accent-fire/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Sparkles size={12} className="text-accent-gold" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              NO FROZEN PRESETS • COOKED TO ORDER
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none flex flex-col sm:flex-row items-center justify-center gap-x-3">
            <Text3D text="THE CRUNCH" className="text-text-primary" delay={0.1} as="span" />
            <Text3D text="MENU" className="text-accent-gold" delay={0.3} as="span" />
          </h1>
          <p className="text-sm text-text-muted">
            All prices are in PKRs and inclusive of our signature spices. Customize your selection and build a real checkout order to send straight to our kitchen via WhatsApp!
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex overflow-x-auto md:overflow-x-visible md:flex-wrap justify-start md:justify-center gap-2 mb-12 border-b border-white/5 pb-6 px-4 md:px-0 -mx-4 md:mx-0 snap-x snap-mandatory scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold tracking-widest transition-all duration-300 min-h-[44px] cursor-pointer shrink-0 snap-start ${
                selectedCategory === cat.id
                  ? 'bg-accent-gold text-bg-primary font-extrabold shadow-[0_4px_15px_rgba(255,199,44,0.2)]'
                  : 'bg-bg-surface text-text-muted hover:text-text-primary hover:bg-white/5 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ 
                  type: 'spring', 
                  stiffness: 400, 
                  damping: 25,
                  layout: { type: 'spring', stiffness: 350, damping: 30 }
                }}
                key={item.id}
                className="h-full"
              >
                <ScrollPop direction="scale" className="h-full" tiltOnMobile={true}>
                  <Tilt3D className="h-full" scaleOnHover={1.03} maxRotate={10}>
                    <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col transition-all duration-300 h-full hover:border-accent-gold/20 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                
                {/* Food Image Container */}
                <div className="relative h-56 overflow-hidden bg-bg-surface/50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={224}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-transparent to-transparent" />
                  
                  {/* Top-left Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-widest shadow-md ${
                            tag === 'Best Seller' || tag === 'Signature'
                              ? 'bg-accent-gold text-bg-primary'
                              : tag.includes('Spicy') || tag.includes('Fire') || tag.includes('HOT')
                              ? 'bg-accent-fire text-white'
                              : 'bg-accent-cool text-white'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Price Tag */}
                  <div className="absolute bottom-4 right-4 bg-bg-primary/90 border border-white/10 px-3 py-1.5 rounded-lg">
                    <span className="text-xs font-mono text-text-muted">Rs.</span>
                    <span className="font-sans font-extrabold text-lg text-accent-gold ml-1">{item.price}</span>
                  </div>
                </div>

                {/* Card Info Content */}
                <div className="p-6 flex flex-col flex-grow gap-3.5">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-display text-2xl tracking-wide text-text-primary hover:text-accent-gold transition-colors">
                      {item.name}
                    </h3>
                    {renderSpiceLevel(item.spicyLevel)}
                  </div>
                  
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed flex-grow">
                    {item.description}
                  </p>

                  <div className="border-t border-white/5 pt-4 flex justify-between items-center gap-4">
                    
                    {/* Add Button */}
                    <motion.button
                      whileHover={{ scale: 1.03, backgroundColor: '#FFC72C', color: '#0A0E17', boxShadow: '0 4px 15px rgba(255,199,44,0.4)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToTray(item.id)}
                      className="w-full h-11 bg-accent-gold/10 text-accent-gold font-bold text-xs tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group min-h-[44px] cursor-pointer border border-accent-gold/20 hover:border-accent-gold"
                    >
                      <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" />
                      ADD TO ORDER TRAY
                    </motion.button>
                    
                  </div>
                </div>
                </div>
                </Tilt3D>
                </ScrollPop>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* FLOATING ORDER TRAY TRIGGER BADGE (Sticky bottom right) */}
      <AnimatePresence>
        {trayItemsCount > 0 && !isTrayOpen && (
          <motion.button
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0, y: 50 }}
            onClick={() => setIsTrayOpen(true)}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-12 sm:h-16 px-4 sm:px-6 bg-accent-gold text-bg-primary font-display text-base sm:text-xl tracking-wider font-extrabold rounded-full shadow-[0_6px_25px_rgba(255,199,44,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 sm:gap-3 cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-2.5 -right-2.5 sm:-top-3.5 sm:-right-3.5 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-accent-fire text-white text-[10px] sm:text-xs font-sans font-bold flex items-center justify-center border-2 border-accent-gold">
                {trayItemsCount}
              </span>
            </div>
            <span className="hidden xs:inline">MY ORDER TRAY</span>
            <span className="xs:hidden">TRAY</span>
            <span className="bg-bg-primary/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-sm font-sans font-bold ml-1">
              Rs. {trayTotal}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* SLIDE-IN ORDER BUILDER PANEL */}
      <AnimatePresence>
        {isTrayOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTrayOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            {/* Sidebar drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-bg-surface border-l border-white/5 shadow-2xl flex flex-col"
            >
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-bg-primary/60">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-accent-gold flex items-center justify-center font-display text-lg text-bg-primary font-bold">
                    FF
                  </div>
                  <div>
                    <h2 className="font-display text-2xl tracking-wide text-text-primary">YOUR CRUNCH TRAY</h2>
                    <span className="text-[10px] font-mono text-accent-gold uppercase tracking-widest">{trayItemsCount} Items Selected</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsTrayOpen(false)}
                  className="h-10 w-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Items Content Scroll */}
              <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4">
                {trayItemsDetails.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 gap-4 text-text-muted">
                    <div className="h-16 w-16 rounded-full border-2 border-white/5 flex items-center justify-center">
                      🍟
                    </div>
                    <div>
                      <p className="font-bold text-text-primary font-sans text-sm">Your order tray is completely empty!</p>
                      <p className="text-xs mt-1">Select some Dynamite Loaded or Masala Fries above to populate your tray.</p>
                    </div>
                  </div>
                ) : (
                  trayItemsDetails.map(({ item, quantity, totalPrice }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl bg-bg-primary/50 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 rounded-lg object-cover border border-white/10"
                          loading="lazy"
                          decoding="async"
                          width={48}
                          height={48}
                        />
                        <div>
                          <h4 className="font-display text-lg text-text-primary leading-tight">{item.name}</h4>
                          <span className="text-xs text-accent-gold font-mono">Rs. {item.price} each</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {/* Adjust quantities */}
                        <div className="flex items-center gap-1.5 bg-bg-surface border border-white/10 rounded-lg p-1">
                          <button
                            onClick={() => handleRemoveOne(item.id)}
                            className="h-6 w-6 rounded bg-white/5 hover:bg-white/10 text-text-primary flex items-center justify-center text-xs"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-xs font-mono px-1 font-bold">{quantity}</span>
                          <button
                            onClick={() => handleAddToTray(item.id)}
                            className="h-6 w-6 rounded bg-white/5 hover:bg-white/10 text-text-primary flex items-center justify-center text-xs"
                          >
                            <Plus size={10} />
                          </button>
                        </div>

                        {/* Total price & Delete */}
                        <div className="text-right flex flex-col items-end gap-1">
                          <span className="font-mono text-xs font-bold">Rs. {totalPrice}</span>
                          <button
                            onClick={() => handleTrashItem(item.id)}
                            className="text-text-muted hover:text-accent-fire transition-colors"
                            title="Remove all"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Order form fields & Checkout */}
              {trayItemsDetails.length > 0 && (
                <div className="p-6 border-t border-white/5 bg-bg-primary/90 flex flex-col gap-4">
                  
                  {/* Total calculation line */}
                  <div className="flex justify-between items-center pb-2 border-b border-white/5 text-sm font-semibold">
                    <span className="text-text-muted font-mono uppercase tracking-wider">Subtotal:</span>
                    <span className="text-accent-gold text-xl font-mono">Rs. {trayTotal}</span>
                  </div>

                  {/* Customer Information Form */}
                  <form onSubmit={handleSendWhatsAppOrder} className="flex flex-col gap-3">
                    
                    {/* Order type tabs */}
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-bg-surface border border-white/5 rounded-lg text-[11px] sm:text-xs">
                      <button
                        type="button"
                        onClick={() => setOrderType('takeaway')}
                        className={`py-2 px-1 rounded-md font-bold tracking-wide uppercase transition-all whitespace-nowrap overflow-hidden text-ellipsis ${
                          orderType === 'takeaway' ? 'bg-accent-gold text-bg-primary font-extrabold' : 'text-text-muted hover:text-white'
                        }`}
                        title="Self-Takeaway"
                      >
                        Takeaway
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('delivery')}
                        className={`py-2 px-1 rounded-md font-bold tracking-wide uppercase transition-all whitespace-nowrap overflow-hidden text-ellipsis ${
                          orderType === 'delivery' ? 'bg-accent-gold text-bg-primary font-extrabold' : 'text-text-muted hover:text-white'
                        }`}
                        title="Home Delivery"
                      >
                        Delivery
                      </button>
                    </div>

                    {/* General Name */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Hamza Butt"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-bg-surface border border-white/5 focus:border-accent-gold rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>

                    {/* Delivery Address (Conditionally visible) */}
                    {orderType === 'delivery' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="overflow-hidden"
                      >
                        <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Delivery Address / House No.</label>
                        <textarea
                          required
                          rows={2}
                          placeholder="e.g. House 45, Street 2, Phase 5, DHA Lahore"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full bg-bg-surface border border-white/5 focus:border-accent-gold rounded-lg px-3 py-2 text-xs focus:outline-none resize-none"
                        />
                        <span className="flex items-center gap-1 text-[10px] text-accent-cool mt-1 font-mono">
                          <AlertCircle size={10} /> Delivery available to nearby Lahore sectors.
                        </span>
                      </motion.div>
                    )}

                    {/* Send Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full h-12 rounded-xl bg-[#25D366] text-white font-display text-xs sm:text-sm md:text-base tracking-wider font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <Send size={14} className="shrink-0" />
                      SEND TO WHATSAPP ORDER DESK
                    </motion.button>
                    <p className="text-[9px] text-center text-text-muted font-mono leading-tight">
                      This opens WhatsApp to FIVE FRIES desk for instant manual processing & rider assignment.
                    </p>

                  </form>

                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* PERSISTENT ORDER NOW FLOATING ACTION BUTTON */}
      <AnimatePresence>
        {!isContactModalOpen && (
          <motion.button
            initial={{ scale: 0, y: 50, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -6, 0]
            }}
            exit={{ scale: 0, y: 50, opacity: 0 }}
            whileHover={{ 
              scale: 1.08, 
              boxShadow: '0 15px 35px rgba(255, 199, 44, 0.6)'
            }}
            whileTap={{ scale: 0.95 }}
            transition={{
              y: {
                repeat: Infinity,
                duration: 2.5,
                ease: 'easeInOut'
              },
              scale: { type: 'spring', stiffness: 260, damping: 20 }
            }}
            onClick={handleOpenContactModal}
            className={`fixed ${
              trayItemsCount > 0 ? 'bottom-20 xs:bottom-20 sm:bottom-6' : 'bottom-4 sm:bottom-6'
            } left-4 sm:left-6 md:left-8 z-40 h-10 sm:h-14 px-3.5 sm:px-5 bg-accent-gold text-bg-primary font-display text-xs sm:text-base tracking-wider font-extrabold rounded-full shadow-[0_6px_25px_rgba(255,199,44,0.35)] flex items-center gap-2 sm:gap-2.5 cursor-pointer group`}
          >
            {/* Custom animated double ripple backdrop ring */}
            <span className="absolute inset-0 rounded-full bg-accent-gold/25 animate-ping pointer-events-none group-hover:hidden" />
            <span className="absolute inset-0 rounded-full bg-accent-gold/15 animate-ping [animation-delay:0.8s] pointer-events-none group-hover:hidden" />
            
            <div className="relative flex items-center justify-center">
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
            </div>
            <span>ORDER NOW</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* INTERACTIVE PRE-FILLED CONTACT MODAL OVERLAY */}
      <AnimatePresence>
        {isContactModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactModalOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.93, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.93, y: 30, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-xl bg-bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto scrollbar-thin z-10"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setIsContactModalOpen(false)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {contactSubmitted ? (
                /* Success Animated State */
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-5"
                >
                  <div className="h-16 w-16 bg-accent-gold/15 rounded-full flex items-center justify-center text-accent-gold border border-accent-gold/30">
                    <CheckCircle size={32} className="animate-bounce" />
                  </div>
                  <div>
                    <h3 className="font-display text-3xl text-accent-gold uppercase tracking-wide">INQUIRY SENT!</h3>
                    <p className="text-sm text-text-muted mt-3 max-w-md mx-auto leading-relaxed">
                      Veeray! Your order inquiry has been logged successfully. Our kitchen team is checking our stock of fresh Russets right now. We will call or email you back within a few minutes to confirm!
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsContactModalOpen(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-text-primary"
                  >
                    CLOSE WINDOW
                  </motion.button>
                </motion.div>
              ) : (
                /* Normal Form State */
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
                  
                  {/* Header labels */}
                  <div className="flex flex-col gap-1 pr-6">
                    <div className="inline-flex items-center gap-1.5 self-start text-accent-gold bg-accent-gold/10 px-2.5 py-1 rounded-md border border-accent-gold/20 mb-1">
                      <Sparkles size={11} />
                      <span className="text-[9px] font-mono font-bold tracking-wider uppercase">PRE-FILLED INQUIRY</span>
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl text-text-primary uppercase tracking-wide leading-none">
                      ORDER <span className="text-accent-gold">NOW</span>
                    </h2>
                    <p className="text-xs text-text-muted leading-relaxed mt-1">
                      Send a message to our order desk. You can submit an email inquiry or click to send the order directly to our WhatsApp dispatch desk.
                    </p>
                  </div>

                  <hr className="border-white/5" />

                  {/* Form fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Hamza Butt"
                        value={contactForm.name}
                        onChange={handleContactFormChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Your Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. hamza@gmail.com"
                        value={contactForm.email}
                        onChange={handleContactFormChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        placeholder="e.g. +92 300 1234567"
                        value={contactForm.phone}
                        onChange={handleContactFormChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Subject</label>
                      <select
                        name="subject"
                        value={contactForm.subject}
                        onChange={handleContactFormChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      >
                        <option value="Order Query">Order Query</option>
                        <option value="Catering Query">Catering &amp; Parties</option>
                        <option value="General Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  {/* Message (Pre-filled!) */}
                  <div>
                    <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">Inquiry Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={handleContactFormChange}
                      className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none resize-none focus:ring-1 focus:ring-accent-gold font-sans"
                      placeholder="Add any extra directions, specifications, or details..."
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-2">
                    {/* WhatsApp Action */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="button"
                      onClick={handleSendWhatsAppFromModal}
                      className="flex-1 h-12 rounded-xl bg-[#25D366] text-white font-display text-sm tracking-wider font-bold shadow-md hover:shadow-lg hover:bg-[#20ba59] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.156 0-5.723 2.57-5.723 5.73 0 1.29.428 2.48 1.157 3.45l-.759 2.78 2.841-.745a5.694 5.694 0 002.484.582c3.157 0 5.725-2.57 5.725-5.73 0-3.16-2.568-5.717-5.725-5.717zm3.1 8.12c-.144.4-.828.783-1.144.825-.286.037-.657.056-1.071-.077-.253-.082-.572-.218-.97-.39-1.696-.73-2.775-2.46-2.86-2.573-.083-.113-.676-.902-.676-1.72 0-.82.428-1.22.583-1.39.155-.17.34-.213.454-.213.113 0 .227.003.326.008.106.005.25.016.39.354.145.348.5.1.22.585.115-.22-.387-.075.642.146.54.17.892.426 1.05.7.158.272.158.498.079.657-.08.16-.316.255-.658.423z"/>
                      </svg>
                      SEND TO WHATSAPP
                    </motion.button>

                    {/* Email/Simulated Inquiry Action */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className="flex-1 h-12 rounded-xl bg-accent-gold text-bg-primary font-display text-sm tracking-wider font-extrabold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={14} className="shrink-0" />
                      SUBMIT EMAIL INQUIRY
                    </motion.button>
                  </div>
                  
                  <p className="text-[9.5px] text-center text-text-muted font-mono leading-tight">
                    💡 Clicking *Send to WhatsApp* launches our instant order dispatch chat helper.
                  </p>

                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
