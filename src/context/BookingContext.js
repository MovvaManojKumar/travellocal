'use client';
import { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookingState, setBookingState] = useState({
    packageBasePrice: 920,
    adults: 2,
    children: 0,
    hotel: { name: 'JW Marriott', price: 0 },
    transfer: { name: 'Pramukh Travels', price: 0 },
    ticketType: { name: 'Sidelines', price: 0 },
    slidelinesDiscount: -2000,
    hotelUpgradePrice: 5000,
    roomUpgradePrice: 5000
  });

  const updateBooking = (key, value) => {
    setBookingState(prev => ({ ...prev, [key]: value }));
  };

  const calculateTotal = () => {
    const base = (bookingState.packageBasePrice * bookingState.adults) + (bookingState.packageBasePrice * 0.5 * bookingState.children);
    const total = base + 
                  bookingState.hotel.price + 
                  bookingState.transfer.price + 
                  bookingState.ticketType.price + 
                  bookingState.slidelinesDiscount + 
                  bookingState.hotelUpgradePrice + 
                  bookingState.roomUpgradePrice;
    return total;
  };

  return (
    <BookingContext.Provider value={{ bookingState, updateBooking, calculateTotal }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
