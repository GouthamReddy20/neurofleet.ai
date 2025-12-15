

type AlertType = 'ticket_booked' | 'ticket_cancelled' | 'new_route' | 'new_bus' | 'profile_updated' | 'password_changed';

interface AlertPayload {
    type: AlertType;
    message: string;
}

export const addAlert = (payload: AlertPayload) => {
    if (typeof window === 'undefined' || !window.localStorage) {
        return;
    }
    
    try {
        const newAlert = {
            ...payload,
            id: `alert-${Date.now()}`,
            timestamp: new Date().toISOString(),
            isRead: false,
        };

        const existingAlerts = JSON.parse(localStorage.getItem('fleetwise-alerts') || '[]');
        const updatedAlerts = [newAlert, ...existingAlerts];
        
        // Optional: Limit the number of stored alerts
        if (updatedAlerts.length > 50) {
            updatedAlerts.length = 50;
        }

        localStorage.setItem('fleetwise-alerts', JSON.stringify(updatedAlerts));

    } catch (error) {
        console.error("Failed to add alert to localStorage", error);
    }
};
