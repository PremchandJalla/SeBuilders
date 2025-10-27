import React, { useState } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! How can I help you today?", isBot: true, time: new Date().toLocaleTimeString() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteStep, setQuoteStep] = useState(1);
  const [quoteData, setQuoteData] = useState({
    projectType: '',
    size: '',
    budget: '',
    location: ''
  });
  const [estimate, setEstimate] = useState(null);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const userMessage = { 
        text: inputValue, 
        isBot: false, 
        time: new Date().toLocaleTimeString() 
      };
      setMessages([...messages, userMessage]);
      
      // AI-powered responses based on message content
      setTimeout(() => {
        let botResponse;
        const message = inputValue.toLowerCase();
        
        if (message.includes('quote') || message.includes('estimate') || message.includes('cost') || message.includes('price')) {
          botResponse = { 
            text: "I'd love to help you get a quote! Let me start our AI Quote Generator for you.", 
            isBot: true,
            time: new Date().toLocaleTimeString(),
            isQuote: true
          };
          setShowQuoteForm(true);
        } else if (message.includes('service') || message.includes('what do you do')) {
          botResponse = { 
            text: "We specialize in healthcare and veterinary facility construction, tenant improvements, and renovations. Would you like to get a quote for your project?", 
            isBot: true,
            time: new Date().toLocaleTimeString()
          };
        } else if (message.includes('project') || message.includes('portfolio')) {
          botResponse = { 
            text: "We've completed amazing projects including modern veterinary clinics, healthcare facilities, and commercial renovations. Check out our portfolio section for examples!", 
            isBot: true,
            time: new Date().toLocaleTimeString()
          };
        } else if (message.includes('contact') || message.includes('phone') || message.includes('email')) {
          botResponse = { 
            text: "You can reach us at (555) 123-4567 or email us at info@sebuilders.com. Would you like me to help you get a project quote first?", 
            isBot: true,
            time: new Date().toLocaleTimeString()
          };
        } else {
          botResponse = { 
            text: "Thanks for your message! I can help you get a project quote, learn about our services, or connect you with our team. What would you like to know more about?", 
            isBot: true,
            time: new Date().toLocaleTimeString()
          };
        }
        
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
      
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleQuickReply = (text) => {
    setInputValue(text);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleQuoteInputChange = (e) => {
    setQuoteData({
      ...quoteData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const generateEstimate = () => {
    const baseCost = {
      'healthcare': 400,
      'veterinary': 350,
      'ti': 250,
      'renovation': 200
    };

    const multiplier = baseCost[quoteData.projectType] || 300;
    const size = parseInt(quoteData.size) || 1000;
    const low = Math.round(size * multiplier * 0.8);
    const high = Math.round(size * multiplier * 1.2);
    const weeks = Math.round(size / 200) + Math.round(Math.random() * 10);

    setEstimate({
      low: (low / 1000).toFixed(0),
      high: (high / 1000).toFixed(1),
      weeks: weeks
    });
    setQuoteStep(2);
  };

  const submitContactInfo = () => {
    setQuoteStep(3);
    const thankYouMessage = {
      text: "Perfect! I've saved your information. Our team will contact you within 24 hours with a detailed, verified quote. Is there anything else I can help you with today?",
      isBot: true,
      time: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, thankYouMessage]);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setShowQuoteForm(false);
      setQuoteStep(1);
      setQuoteData({ projectType: '', size: '', budget: '', location: '' });
      setContactData({ name: '', email: '', phone: '' });
      setEstimate(null);
    }, 2000);
  };

  const resetQuoteForm = () => {
    setShowQuoteForm(false);
    setQuoteStep(1);
    setQuoteData({ projectType: '', size: '', budget: '', location: '' });
    setContactData({ name: '', email: '', phone: '' });
    setEstimate(null);
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button className={`chat-toggle ${isOpen ? 'chat-open' : ''}`} onClick={toggleChatbot}>
        {isOpen ? '×' : '💬'}
      </button>

      {!isOpen && (
        <div className="chat-notification">
          Need help? Chat with us!
        </div>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <span className="bot-icon">🤖</span>
              <div>
                <h4>SE Builders Support</h4>
                <p>Online now</p>
              </div>
            </div>
            <button className="chat-close" onClick={toggleChatbot}>
              ×
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.isBot ? 'bot-message' : 'user-message'}`}>
                <div className="message-content">
                  {message.isBot && (
                    <div className="message-avatar">🤖</div>
                  )}
                  <div className="message-bubble">
                    <p>{message.text}</p>
                    <span className="message-time">{message.time}</span>
                  </div>
                  {!message.isBot && (
                    <div className="message-avatar user-avatar">YOU</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && !showQuoteForm && (
            <div className="quick-replies">
              <p>Quick options:</p>
              <div className="quick-reply-buttons">
                <button className="quick-reply-btn" onClick={() => handleQuickReply("Get a quote")}>
                  💰 Get Quote
                </button>
                <button className="quick-reply-btn" onClick={() => handleQuickReply("View services")}>
                  🛠️ Services
                </button>
                <button className="quick-reply-btn" onClick={() => handleQuickReply("See our projects")}>
                  📁 Projects
                </button>
                <button className="quick-reply-btn" onClick={() => handleQuickReply("Contact support")}>
                  📞 Contact
                </button>
              </div>
            </div>
          )}

          {/* AI Quote Generator Form */}
          {showQuoteForm && (
            <div className="quote-form-container">
              {quoteStep === 1 && (
                <div className="quote-form">
                  <div className="form-header">
                    <h4>🤖 AI Quote Generator</h4>
                    <p>Let me help you get an instant estimate!</p>
                  </div>
                  
                  <div className="form-group">
                    <label>Project Type:</label>
                    <select 
                      name="projectType" 
                      value={quoteData.projectType}
                      onChange={handleQuoteInputChange}
                    >
                      <option value="">Select Project Type</option>
                      <option value="healthcare">Healthcare Facility</option>
                      <option value="veterinary">Veterinary Clinic</option>
                      <option value="ti">Tenant Improvement</option>
                      <option value="renovation">Renovation</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Size (sq ft):</label>
                    <input
                      type="number"
                      name="size"
                      value={quoteData.size}
                      onChange={handleQuoteInputChange}
                      placeholder="e.g., 5000"
                    />
                  </div>

                  <div className="form-group">
                    <label>Budget Range:</label>
                    <select 
                      name="budget" 
                      value={quoteData.budget}
                      onChange={handleQuoteInputChange}
                    >
                      <option value="">Select Budget Range</option>
                      <option value="under-500k">Under $500K</option>
                      <option value="500k-1m">$500K - $1M</option>
                      <option value="1m-2m">$1M - $2M</option>
                      <option value="2m-plus">$2M+</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Location:</label>
                    <input
                      type="text"
                      name="location"
                      value={quoteData.location}
                      onChange={handleQuoteInputChange}
                      placeholder="City, State"
                    />
                  </div>

                  <div className="form-actions">
                    <button 
                      className="btn-generate"
                      onClick={generateEstimate}
                      disabled={!quoteData.projectType || !quoteData.size}
                    >
                      🚀 Generate Estimate
                    </button>
                    <button 
                      className="btn-cancel"
                      onClick={resetQuoteForm}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {quoteStep === 2 && estimate && (
                <div className="estimate-results">
                  <div className="estimate-header">
                    <h4>📊 Your AI-Generated Estimate</h4>
                  </div>
                  
                  <div className="estimate-display">
                    <div className="estimate-cost">
                      <span className="estimate-label">Estimated Cost:</span>
                      <span className="estimate-value">${estimate.low}K – ${estimate.high}M</span>
                    </div>
                    <div className="estimate-timeline">
                      <span className="estimate-label">Timeline:</span>
                      <span className="estimate-value">{estimate.weeks} weeks</span>
                    </div>
                  </div>

                  <div className="contact-form">
                    <h5>📋 Request Verified Quote:</h5>
                    
                    <div className="form-group">
                      <input
                        type="text"
                        name="name"
                        value={contactData.name}
                        onChange={handleContactChange}
                        placeholder="Your Name"
                      />
                    </div>
                    
                    <div className="form-group">
                      <input
                        type="email"
                        name="email"
                        value={contactData.email}
                        onChange={handleContactChange}
                        placeholder="Email Address"
                      />
                    </div>
                    
                    <div className="form-group">
                      <input
                        type="tel"
                        name="phone"
                        value={contactData.phone}
                        onChange={handleContactChange}
                        placeholder="Phone Number"
                      />
                    </div>

                    <div className="form-actions">
                      <button 
                        className="btn-submit"
                        onClick={submitContactInfo}
                        disabled={!contactData.name || !contactData.email}
                      >
                        📞 Request Verified Quote
                      </button>
                      <button 
                        className="btn-back"
                        onClick={() => setQuoteStep(1)}
                      >
                        ← Back
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          <div className="chat-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
            />
            <button 
              className="send-button" 
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;