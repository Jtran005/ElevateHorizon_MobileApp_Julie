const config = {
  baseUrl: "http://localhost:3000"
};

class RequestService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, options = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      },
      ...options
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to complete request. Please try again.");
    }

    return data;
  }

  async getEvents({ q = "", category = "", date = "" } = {}) {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category && category !== "All") params.set("category", category);
    if (date) params.set("date", date);

    const queryString = params.toString() ? `?${params.toString()}` : "";
    const result = await this.request(`/api/events${queryString}`);
    return result.data;
  }

  async getEventById(id) {
    const result = await this.request(`/api/events/${id}`);
    return result.data;
  }

  async createEvent(eventData) {
    const result = await this.request("/api/events", {
      method: "POST",
      body: JSON.stringify(eventData)
    });
    return result.data;
  }

  async updateEvent(id, updates) {
    const result = await this.request(`/api/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates)
    });
    return result.data;
  }

  async deleteEvent(id) {
    return await this.request(`/api/events/${id}`, {
      method: "DELETE"
    });
  }

  async registerForEvent(registrationData) {
    return await this.request("/api/registrations", {
      method: "POST",
      body: JSON.stringify(registrationData)
    });
  }
}

const requestService = new RequestService(config.baseUrl);
export default requestService;