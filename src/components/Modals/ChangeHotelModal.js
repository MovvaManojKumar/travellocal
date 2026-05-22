import Modal from '../Modal/Modal';
import SelectionOption from '../SelectionOption/SelectionOption';
import { useBooking } from '@/context/BookingContext';

const hotels = [
  { id: 'jw', name: 'JW Marriott', subtitle: 'Preferred', price: 0, description: 'A cozy space designed for comfort, featuring a plush double bed, modern amenities, and an en-suite bathroom. Ideal for couples' },
  { id: 'hilton', name: 'The Hilton', subtitle: '', price: 200, description: 'A cozy space designed for comfort, featuring a plush double bed, modern amenities, and an en-suite bathroom. Ideal for couples' },
  { id: 'holidayinn', name: 'The Holiday Inn', subtitle: '', price: 320, description: 'A cozy space designed for comfort, featuring a plush double bed, modern amenities, and an en-suite bathroom. Ideal for couples' },
];

export default function ChangeHotelModal({ isOpen, onClose }) {
  const { bookingState, updateBooking } = useBooking();

  const handleSelect = (hotel) => {
    updateBooking('hotel', { name: hotel.name, price: hotel.price });
    updateBooking('hotelUpgradePrice', hotel.price);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change Hotel">
      {hotels.map(hotel => (
        <SelectionOption
          key={hotel.id}
          title={hotel.name}
          subtitle={hotel.subtitle}
          price={hotel.price}
          description={hotel.description}
          isSelected={bookingState.hotel.name === hotel.name}
          onSelect={() => handleSelect(hotel)}
        />
      ))}
      <div style={{ marginTop: '2rem' }}>
        <button className="btn-primary" style={{ width: '100%' }} onClick={onClose}>
          SAVE & CLOSE
        </button>
      </div>
    </Modal>
  );
}
