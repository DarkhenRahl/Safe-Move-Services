// Track Order JavaScript Functionality

// Sample order data for demonstration - International Examples
const sampleOrders = {
    'SH2025001234': {
        orderNumber: 'SH2025001234',
        orderDate: 'January 18, 2025',
        status: 'in-transit',
        currentStep: 3,
        moveFrom: '123 Oak Street, Washington, DC 20001, USA',
        moveTo: '456 Pine Avenue, Arlington, VA 22201, USA',
        distance: '12.5 miles',
        moveType: 'Residential - 2 Bedroom Apartment',
        region: 'North America',
        teamLeader: {
            name: 'Mike Johnson',
            phone: '+1 (555) 987-6543',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=60&h=60'
        },
        teamMember: {
            name: 'David Smith',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60'
        },
        vehicle: '26ft Moving Truck - License: SH2025',
        total: '$1,050.00',
        currency: 'USD',
        updates: [
            {
                time: '8:45 AM EST',
                title: 'Team is 15 minutes away from delivery location',
                description: 'The moving team is currently en route to your new address. Estimated arrival: 9:00 AM EST'
            },
            {
                time: '8:00 AM EST',
                title: 'Departed from origin',
                description: 'Your belongings have been loaded and the team is now heading to the destination.'
            },
            {
                time: '7:30 AM EST',
                title: 'Loading in progress',
                description: 'The team has arrived at your pickup location and is loading your items.'
            }
        ]
    },
    'SH2025001235': {
        orderNumber: 'SH2025001235',
        orderDate: 'January 20, 2025',
        status: 'completed',
        currentStep: 5,
        moveFrom: '789 Regent Street, London, W1B 4HS, UK',
        moveTo: '321 Kensington Road, London, SW7 2AR, UK',
        distance: '8.3 miles',
        moveType: 'Residential - 3 Bedroom House',
        region: 'Europe',
        teamLeader: {
            name: 'James Williams',
            phone: '+44 20 7946 0958',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60'
        },
        teamMember: {
            name: 'Oliver Brown',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=60&h=60'
        },
        vehicle: '7.5 Tonne Moving Lorry - License: LN25 ABC',
        total: '£875.00',
        currency: 'GBP',
        updates: [
            {
                time: '4:30 PM GMT',
                title: 'Move completed successfully',
                description: 'All items have been delivered and unpacked. Thank you for choosing SafeHands International!'
            },
            {
                time: '2:15 PM GMT',
                title: 'Delivery completed',
                description: 'All items have been unloaded at your new location.'
            },
            {
                time: '11:45 AM GMT',
                title: 'Arrived at destination',
                description: 'The team has arrived at your new address and begun unloading.'
            }
        ]
    },
    'SH2025001236': {
        orderNumber: 'SH2025001236',
        orderDate: 'January 22, 2025',
        status: 'confirmed',
        currentStep: 1,
        moveFrom: '555 Collins Street, Melbourne, VIC 3000, Australia',
        moveTo: '777 George Street, Sydney, NSW 2000, Australia',
        distance: '878 km',
        moveType: 'Commercial - Small Office',
        region: 'Asia-Pacific',
        teamLeader: {
            name: 'Jack Thompson',
            phone: '+61 3 9123 4567',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=60&h=60'
        },
        teamMember: {
            name: 'Ryan Clarke',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&h=60'
        },
        vehicle: '8 Tonne Moving Truck - License: AUS2025',
        total: 'AUD $1,275.00',
        currency: 'AUD',
        updates: [
            {
                time: '2:15 PM AEDT',
                title: 'International move confirmed and scheduled',
                description: 'Your interstate move has been confirmed for January 22, 2025. Team assignment in progress.'
            },
            {
                time: '10:30 AM AEDT',
                title: 'Order received',
                description: 'We have received your moving request and are processing the details.'
            }
        ]
    }
};

// Timeline step definitions
const timelineSteps = [
    {
        id: 'step-1',
        title: 'Order Confirmed',
        description: 'Your move has been scheduled and confirmed',
        icon: 'fas fa-check'
    },
    {
        id: 'step-2',
        title: 'Team Assigned',
        description: 'Professional moving team has been assigned to your move',
        icon: 'fas fa-check'
    },
    {
        id: 'step-3',
        title: 'In Transit',
        description: 'Your belongings are currently being transported',
        icon: 'fas fa-truck'
    },
    {
        id: 'step-4',
        title: 'Delivery',
        description: 'Items will be delivered to your new location',
        icon: 'fas fa-home'
    },
    {
        id: 'step-5',
        title: 'Move Complete',
        description: 'All items delivered and move completed',
        icon: 'fas fa-clipboard-check'
    }
];

// DOM Elements
const trackingForm = document.getElementById('trackingForm');
const orderStatusSection = document.getElementById('orderStatusSection');
const sampleButtons = document.querySelectorAll('.sample-btn');

// Form submission handler - No email required
trackingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const trackingNumber = document.getElementById('trackingNumber').value.trim().toUpperCase();
    
    // Basic validation
    if (!trackingNumber) {
        showNotification('Please enter your tracking number.', 'error');
        return;
    }
    
    // Show loading state
    showLoadingState(true);
    
    // Simulate API call
    setTimeout(() => {
        showLoadingState(false);
        
        if (sampleOrders[trackingNumber]) {
            displayOrderStatus(trackingNumber);
            showNotification('Order found! Displaying tracking information.', 'success');
        } else {
            showNotification('Order not found. Please check your tracking number and try again.', 'error');
        }
    }, 1500);
});

// Sample button handlers
sampleButtons.forEach(button => {
    button.addEventListener('click', function() {
        const trackingNumber = this.getAttribute('data-tracking');
        document.getElementById('trackingNumber').value = trackingNumber;
        
        // Auto-submit the form
        setTimeout(() => {
            trackingForm.dispatchEvent(new Event('submit'));
        }, 500);
    });
});

// Display order status
function displayOrderStatus(trackingNumber) {
    const order = sampleOrders[trackingNumber];
    if (!order) return;
    
    // Update order header
    document.getElementById('displayOrderNumber').textContent = order.orderNumber;
    document.getElementById('displayOrderDate').textContent = order.orderDate;
    
    // Update move details
    document.getElementById('moveFrom').textContent = order.moveFrom;
    document.getElementById('moveTo').textContent = order.moveTo;
    document.getElementById('moveDistance').textContent = order.distance;
    document.getElementById('moveType').textContent = order.moveType;
    
    // Update team information
    updateTeamInfo(order);
    
    // Update timeline
    updateTimeline(order.currentStep, order.status);
    
    // Update live updates
    updateLiveUpdates(order.updates);
    
    // Update cost with currency
    updateCostSection(order);
    
    // Show the order status section
    orderStatusSection.style.display = 'block';
    
    // Scroll to the status section
    setTimeout(() => {
        orderStatusSection.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Update team information
function updateTeamInfo(order) {
    const teamSection = document.querySelector('.detail-card:nth-of-type(2)');
    
    teamSection.innerHTML = `
        <h3><i class="fas fa-users"></i> Team Information</h3>
        <div class="team-member">
            <img src="${order.teamLeader.image}" alt="Team Leader">
            <div>
                <strong>${order.teamLeader.name}</strong>
                <span>Team Leader</span>
                <span class="team-phone">${order.teamLeader.phone}</span>
            </div>
        </div>
        <div class="team-member">
            <img src="${order.teamMember.image}" alt="Team Member">
            <div>
                <strong>${order.teamMember.name}</strong>
                <span>Mover Specialist</span>
            </div>
        </div>
        <div class="vehicle-info">
            <i class="fas fa-truck"></i>
            <div>
                <strong>Vehicle:</strong>
                <span>${order.vehicle}</span>
            </div>
        </div>
        <div class="region-info">
            <i class="fas fa-globe"></i>
            <div>
                <strong>Service Region:</strong>
                <span>${order.region}</span>
            </div>
        </div>
    `;
}

// Update timeline based on current step
function updateTimeline(currentStep, status) {
    timelineSteps.forEach((step, index) => {
        const stepElement = document.getElementById(step.id);
        const stepNumber = index + 1;
        
        // Remove all classes
        stepElement.classList.remove('completed', 'active', 'pending');
        
        // Add appropriate class
        if (stepNumber < currentStep || (stepNumber === currentStep && status === 'completed')) {
            stepElement.classList.add('completed');
        } else if (stepNumber === currentStep) {
            stepElement.classList.add('active');
        } else {
            stepElement.classList.add('pending');
        }
        
        // Update icon
        const icon = stepElement.querySelector('.timeline-icon i');
        if (stepElement.classList.contains('completed')) {
            icon.className = 'fas fa-check';
        } else {
            icon.className = step.icon;
        }
    });
}

// Update live updates section
function updateLiveUpdates(updates) {
    const updatesContainer = document.querySelector('.live-updates');
    
    let updatesHTML = `
        <h3><i class="fas fa-bell"></i> Live Updates</h3>
    `;
    
    updates.forEach(update => {
        updatesHTML += `
            <div class="update-item">
                <div class="update-time">${update.time}</div>
                <div class="update-content">
                    <strong>${update.title}</strong>
                    <p>${update.description}</p>
                </div>
            </div>
        `;
    });
    
    updatesContainer.innerHTML = updatesHTML;
}

// Update cost section with currency
function updateCostSection(order) {
    const costCard = document.querySelector('.detail-card:nth-of-type(4)');
    
    costCard.innerHTML = `
        <h3><i class="fas fa-dollar-sign"></i> Cost Breakdown</h3>
        <div class="cost-item">
            <span>Base Moving Service:</span>
            <strong>${order.currency === 'USD' ? '$750.00' : order.currency === 'GBP' ? '£625.00' : 'AUD $975.00'}</strong>
        </div>
        <div class="cost-item">
            <span>Additional Services:</span>
            <strong>${order.currency === 'USD' ? '$200.00' : order.currency === 'GBP' ? '£165.00' : 'AUD $200.00'}</strong>
        </div>
        <div class="cost-item">
            <span>Insurance & Handling:</span>
            <strong>${order.currency === 'USD' ? '$100.00' : order.currency === 'GBP' ? '£85.00' : 'AUD $100.00'}</strong>
        </div>
        <div class="cost-item total">
            <span>Total Amount (${order.currency}):</span>
            <strong>${order.total}</strong>
        </div>
        <div class="payment-status paid">
            <i class="fas fa-check-circle"></i> Payment Completed
        </div>
    `;
}

// Loading state for form
function showLoadingState(isLoading) {
    const submitBtn = trackingForm.querySelector('button[type="submit"]');
    
    if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-search"></i> Track My Move';
    }
}

// Contact support function
function contactSupport() {
    const orderNumber = document.getElementById('displayOrderNumber').textContent;
    const order = sampleOrders[orderNumber];
    const message = `I need assistance with my move. Order Number: ${orderNumber}`;
    const phoneNumber = order ? order.teamLeader.phone : '+1 (555) 123-4567';
    
    // Create modal for contact options
    const contactModal = `
        <div class="contact-modal" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        ">
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 12px;
                max-width: 400px;
                width: 90%;
                text-align: center;
            ">
                <h3 style="margin-bottom: 1.5rem; color: var(--text-dark);">Contact Your Moving Team</h3>
                <p style="margin-bottom: 2rem; color: var(--text-light);">Order: ${orderNumber}</p>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <a href="tel:${phoneNumber}" class="btn btn-primary" style="text-decoration: none;">
                        <i class="fas fa-phone"></i> Call ${phoneNumber}
                    </a>
                    <a href="mailto:support@safehandsinternational.com?subject=Move Assistance - ${orderNumber}&body=${encodeURIComponent(message)}" class="btn btn-secondary" style="text-decoration: none;">
                        <i class="fas fa-envelope"></i> Send Email
                    </a>
                    <button onclick="this.closest('.contact-modal').remove()" class="btn btn-secondary" style="background: var(--gray-200); color: var(--text-dark);">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', contactModal);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        max-width: 400px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 1500;
        animation: slideInRight 0.3s ease;
        transform: translateX(100%);
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 300);
}

// Auto-refresh simulation for active orders
function startAutoRefresh() {
    const orderNumber = document.getElementById('displayOrderNumber')?.textContent;
    if (!orderNumber) return;
    
    const order = sampleOrders[orderNumber];
    if (!order || order.status === 'completed') return;
    
    // Simulate updates every 30 seconds for active orders
    setInterval(() => {
        if (order.status === 'in-transit') {
            // Add a new update occasionally
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
            });
            
            const randomUpdates = [
                {
                    time: timeString,
                    title: 'Location update',
                    description: 'Moving team is making good progress. ETA remains on schedule.'
                },
                {
                    time: timeString,
                    title: 'Traffic update',
                    description: 'Team is navigating through light traffic. No delays expected.'
                }
            ];
            
            // Randomly add an update (low probability)
            if (Math.random() < 0.1) {
                const randomUpdate = randomUpdates[Math.floor(Math.random() * randomUpdates.length)];
                order.updates.unshift(randomUpdate);
                updateLiveUpdates(order.updates);
            }
        }
    }, 30000); // 30 seconds
}

// Initialize page functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('SafeHands International Track Order page loaded successfully!');
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: auto;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .contact-modal {
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .region-info {
            display: flex;
            align-items: center;
            gap: 1rem;
            background: var(--gray-50);
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
        }
        
        .region-info i {
            color: var(--primary-color);
            font-size: 1.25rem;
        }
        
        .region-info div {
            display: flex;
            flex-direction: column;
        }
        
        .region-info strong {
            color: var(--text-dark);
            margin-bottom: 0.25rem;
        }
        
        .region-info span {
            color: var(--text-light);
            font-size: 0.9rem;
        }
    `;
    document.head.appendChild(style);
    
    // Check if there's a tracking number in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const trackingFromUrl = urlParams.get('tracking');
    if (trackingFromUrl && sampleOrders[trackingFromUrl.toUpperCase()]) {
        document.getElementById('trackingNumber').value = trackingFromUrl.toUpperCase();
        
        // Auto-submit after a short delay
        setTimeout(() => {
            trackingForm.dispatchEvent(new Event('submit'));
        }, 1000);
    }
    
    // Start auto-refresh for any displayed orders
    setTimeout(startAutoRefresh, 2000);
});

// Handle back navigation
window.addEventListener('popstate', function() {
    // Hide order status section if going back
    if (orderStatusSection.style.display === 'block') {
        orderStatusSection.style.display = 'none';
        trackingForm.reset();
    }
});