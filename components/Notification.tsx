import React from 'react';
import { useAppContext } from '../context/AppContext';

const Notification: React.FC = () => {
    const { notification } = useAppContext();

    // Use a state to control visibility for transitions
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
        if (notification) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
            }, 2700); // Start fade-out before removal
            return () => clearTimeout(timer);
        } else {
            setVisible(false);
        }
    }, [notification]);

    if (!notification) {
        return null;
    }

    return (
        <div 
            className={`fixed top-5 left-1/2 -translate-x-1/2 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg z-50 transition-all duration-300 ease-out
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}
            `}
        >
            <p className="font-semibold">{notification}</p>
        </div>
    );
};

export default Notification;
