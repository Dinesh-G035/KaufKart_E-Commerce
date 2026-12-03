import { FaBoxOpen } from 'react-icons/fa';
import Button from './Button';

const EmptyState = ({
  icon: Icon = FaBoxOpen,
  title = 'Nothing here yet',
  message = 'Check back later or explore other sections.',
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fadeIn">
      <div className="w-24 h-24 rounded-full bg-primary-light flex items-center justify-center mb-6">
        <Icon className="w-12 h-12 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-dark mb-2 font-heading">{title}</h3>
      <p className="text-gray-custom text-sm text-center max-w-md mb-6">{message}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="lg">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
