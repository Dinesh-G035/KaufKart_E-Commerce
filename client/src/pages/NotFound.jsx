import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 animate-fadeIn">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-primary font-heading mb-2">404</h1>
        <h2 className="text-2xl font-bold text-dark mb-3 font-heading">Page Not Found</h2>
        <p className="text-gray-custom mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg" icon={FiHome}>
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
