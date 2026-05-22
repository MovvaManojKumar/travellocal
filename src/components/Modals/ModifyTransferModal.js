import Modal from '../Modal/Modal';
import SelectionOption from '../SelectionOption/SelectionOption';
import { useBooking } from '@/context/BookingContext';

const transfers = [
  { id: 'pramukh', name: 'Pramukh Travels', subtitle: 'Preferred | Suzuki Ciaz', price: 0, description: 'Arrive on time and in style with chauffeured car service. A luxury airport taxi alternative in Doha.' },
  { id: 'innova', name: 'Toyota Innova', subtitle: '', price: 200, description: '' },
  { id: 'sclass', name: 'Mercedes Benz S Class', subtitle: '', price: 1200, description: '' },
  { id: 'bus', name: 'Bus From Airport to Stadium', subtitle: 'per seat', price: 200, description: '' },
];

export default function ModifyTransferModal({ isOpen, onClose }) {
  const { bookingState, updateBooking } = useBooking();

  const handleSelect = (transfer) => {
    updateBooking('transfer', { name: transfer.name, price: transfer.price });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Modify Transfer">
      {transfers.map(transfer => (
        <SelectionOption
          key={transfer.id}
          title={transfer.name}
          subtitle={transfer.subtitle}
          price={transfer.price}
          description={transfer.description}
          isSelected={bookingState.transfer.name === transfer.name}
          onSelect={() => handleSelect(transfer)}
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
