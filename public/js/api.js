// API Service for Hyperfocus Zone Support Hub
class ApiService {
  constructor() {
    this.baseUrl = 'http://localhost:5000/api';
  }

  // Get all support tickets
  async getTickets() {
    try {
      const response = await fetch(`${this.baseUrl}/tickets`);
      if (!response.ok) throw new Error('Failed to fetch tickets');
      return await response.json();
    } catch (error) {
      console.error('Error fetching tickets:', error);
      throw error;
    }
  }

  // Create a new support ticket
  async createTicket(ticketData) {
    try {
      const response = await fetch(`${this.baseUrl}/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ticketData),
      });
      if (!response.ok) throw new Error('Failed to create ticket');
      return await response.json();
    } catch (error) {
      console.error('Error creating ticket:', error);
      throw error;
    }
  }

  // Update ticket status
  async updateTicketStatus(ticketId, status) {
    try {
      const response = await fetch(`${this.baseUrl}/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update ticket status');
      return await response.json();
    } catch (error) {
      console.error('Error updating ticket status:', error);
      throw error;
    }
  }
}

// Initialize API service
const apiService = new ApiService();

// Example usage:
// const tickets = await apiService.getTickets();
// const newTicket = await apiService.createTicket({ title: 'New Issue', priority: 'High' });
// const updatedTicket = await apiService.updateTicketStatus(1, 'In Progress');
