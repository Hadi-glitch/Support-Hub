import { useState, useEffect } from 'react'

// Simulated API calls
const submitContactForm = async (data) => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return { success: true, message: 'Message sent successfully' }
}

const saveSettings = async (data) => {
  await new Promise(resolve => setTimeout(resolve, 800))
  return { success: true }
}

const fetchTickets = async () => {
  // Simulate slow API call
  await new Promise(resolve => setTimeout(resolve, 2000))
  return [
    {
      id: 'TKT-1001',
      subject: 'Cannot access my account',
      description: 'I\'ve been trying to log in for the past hour but keep getting an error message.',
      status: 'open',
      priority: 'high',
      created: '2 hours ago'
    },
    {
      id: 'TKT-1002',
      subject: 'Billing question',
      description: 'I was charged twice for my subscription this month.',
      status: 'in-progress',
      priority: 'medium',
      created: '5 hours ago'
    },
    {
      id: 'TKT-1003',
      subject: 'Feature request',
      description: 'Would love to see dark mode added to the app.',
      status: 'open',
      priority: 'low',
      created: '1 day ago'
    },
    {
      id: 'TKT-1004',
      subject: 'Data export not working',
      description: 'The export button doesn\'t seem to do anything when I click it.',
      status: 'resolved',
      priority: 'medium',
      created: '3 days ago'
    }
  ]
}

function App() {
  const [currentPage, setCurrentPage] = useState('contact')
  const [showSuccess, setShowSuccess] = useState(false)
  const [tickets, setTickets] = useState([])
  const [isLoadingTickets, setIsLoadingTickets] = useState(false)
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  // Settings form state
  const [settings, setSettings] = useState({
    email: 'user@example.com',
    notifications: true,
    autoReply: false
  })

  // Load tickets when dashboard page is opened
  useEffect(() => {
    if (currentPage === 'tickets') {
      loadTickets()
    }
  }, [currentPage])

  const loadTickets = async () => {
    setIsLoadingTickets(true)
    // UX BUG #3: Loading state is set but never displayed!
    // The CSS has .loading { display: none }
    const data = await fetchTickets()
    setTickets(data)
    setIsLoadingTickets(false)
  }

  // UX BUG #1: Success message disappears in 3 seconds
  // AI generated this without thinking about user psychology
  const handleContactSubmit = async (e) => {
    e.preventDefault()
    await submitContactForm(contactForm)
    
    setShowSuccess(true)
    // Message will auto-hide via CSS animation after 3 seconds
    // User might miss it!
    
    // Reset form
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 3000)
  }

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    })
  }

  // UX BUG #2: Save and Cancel buttons look identical
  // AI didn't think about user confusion
  const handleSaveSettings = async (e) => {
    e.preventDefault()
    await saveSettings(settings)
    alert('Settings saved successfully!')
  }

  const handleCancelSettings = () => {
    // Reset to original values
    setSettings({
      email: 'user@example.com',
      notifications: true,
      autoReply: false
    })
  }

  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">🎧 Support Hub</div>
          <nav className="nav">
            <button
              className={`nav-btn ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => setCurrentPage('contact')}
            >
              Contact Us
            </button>
            <button
              className={`nav-btn ${currentPage === 'settings' ? 'active' : ''}`}
              onClick={() => setCurrentPage('settings')}
            >
              Settings
            </button>
            <button
              className={`nav-btn ${currentPage === 'tickets' ? 'active' : ''}`}
              onClick={() => setCurrentPage('tickets')}
            >
              My Tickets
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        {currentPage === 'contact' && (
          <>
            <h1 className="page-title">Contact Support</h1>
            <p className="page-subtitle">Send us a message and we'll get back to you within 24 hours</p>

            <div className="card">
              {/* UX BUG #1: This message disappears after 3 seconds */}
              {showSuccess && (
                <div className="success-message">
                  <span>✓</span>
                  <span>Your message has been sent successfully! We'll respond within 24 hours.</span>
                </div>
              )}

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-input"
                    value={contactForm.subject}
                    onChange={handleContactChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-textarea"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                  Send Message
                </button>
              </form>
            </div>
          </>
        )}

        {currentPage === 'settings' && (
          <>
            <h1 className="page-title">Account Settings</h1>
            <p className="page-subtitle">Manage your account preferences</p>

            <div className="card">
              <h3>Profile Settings</h3>
              
              <form onSubmit={handleSaveSettings}>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={settings.email}
                    onChange={handleSettingsChange}
                  />
                </div>

                <div className="form-group">
                  <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                    <input
                      type="checkbox"
                      name="notifications"
                      checked={settings.notifications}
                      onChange={handleSettingsChange}
                    />
                    <span>Email notifications</span>
                  </label>
                </div>

                <div className="form-group">
                  <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                    <input
                      type="checkbox"
                      name="autoReply"
                      checked={settings.autoReply}
                      onChange={handleSettingsChange}
                    />
                    <span>Auto-reply to tickets</span>
                  </label>
                </div>

                {/* UX BUG #2: Save and Cancel buttons look IDENTICAL */}
                <div className="button-group">
                  <button type="submit" className="btn btn-save">
                    Save Changes
                  </button>
                  <button type="button" className="btn btn-cancel" onClick={handleCancelSettings}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </>
        )}

        {currentPage === 'tickets' && (
          <>
            <h1 className="page-title">My Tickets</h1>
            <p className="page-subtitle">Track your support requests</p>

            {/* UX BUG #3: Loading state never shows even though isLoadingTickets is true */}
            {isLoadingTickets && (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading tickets...</p>
              </div>
            )}

            {!isLoadingTickets && tickets.length > 0 && (
              <div className="tickets-grid">
                {tickets.map(ticket => (
                  <div key={ticket.id} className="ticket-card">
                    <div className="ticket-header">
                      <span className="ticket-id">{ticket.id}</span>
                      <span className={`ticket-status status-${ticket.status}`}>
                        {ticket.status.replace('-', ' ')}
                      </span>
                    </div>
                    <h4 className="ticket-subject">{ticket.subject}</h4>
                    <p className="ticket-description">{ticket.description}</p>
                    <div className="ticket-meta">
                      <span>Priority: {ticket.priority}</span>
                      <span>Created: {ticket.created}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!isLoadingTickets && tickets.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <p>No tickets yet</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
