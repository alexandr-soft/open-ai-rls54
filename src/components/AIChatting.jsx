import React from "react";

import { useState } from "react";
function AIChatting() {
  const [user, setUser] = useState("");
  const [prompt, setPrompt] = useState("");
  const [bot, setBot] = useState({
    role: "",
    content: ""
  });
  const [loading, setLoading] = useState(false);



  const sendMessage = async () => {
    setUser(prompt);
    setLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}aichat`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      }).then(res => res.json()).then(data => setBot({
        role: data.role,
        content: data.content
      }))

    }
    catch (err) {

      console.log(err);
    }
    setLoading(false);
    // setBot(response.data.choices[0].text);

  };

  return (
    <div className="card slide-up" style={{ maxWidth: '900px', margin: '0 auto', height: '70vh', display: 'flex', flexDirection: 'column' }}>
      {/* Chat Header */}
      <div style={{
        padding: 'var(--spacing-lg)',
        borderBottom: '1px solid var(--gray-200)',
        background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
        color: 'white',
        borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
      }}>
        <div className="d-flex align-items-center">
          <div style={{
            width: '40px',
            height: '40px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 'var(--spacing-md)'
          }}>
            🤖
          </div>
          <div>
            <h5 style={{ margin: 0, fontWeight: '600' }}>AI Tutor</h5>
            <small style={{ opacity: 0.8 }}>Ready to help you learn</small>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div style={{
        flex: 1,
        padding: 'var(--spacing-lg)',
        overflowY: 'auto',
        background: 'var(--gray-50)'
      }}>
        {user.length === 0 ? (
          <div className="text-center" style={{ padding: 'var(--spacing-2xl) 0' }}>
            <div style={{
              fontSize: '3rem',
              marginBottom: 'var(--spacing-lg)',
              opacity: 0.6
            }}>
              💬
            </div>
            <h4 style={{ color: 'var(--gray-600)', marginBottom: 'var(--spacing-sm)' }}>
              Welcome to AI Tutor!
            </h4>
            <p style={{ color: 'var(--gray-500)' }}>
              Ask me anything you'd like to learn about. I'm here to help!
            </p>
          </div>
        ) : (
          <div>
            {/* User Message */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginBottom: 'var(--spacing-lg)'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
                color: 'white',
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderRadius: 'var(--radius-lg) var(--radius-lg) var(--radius-sm) var(--radius-lg)',
                maxWidth: '70%',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <strong>You:</strong> {user}
              </div>
            </div>

            {/* AI Response */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-start',
              marginBottom: 'var(--spacing-lg)'
            }}>
              <div style={{
                background: 'white',
                color: 'var(--gray-800)',
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderRadius: 'var(--radius-lg) var(--radius-lg) var(--radius-lg) var(--radius-sm)',
                maxWidth: '70%',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--gray-200)'
              }}>
                {loading ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid var(--gray-300)',
                      borderTop: '2px solid var(--primary-color)',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    AI is thinking...
                  </div>
                ) : (
                  <div>
                    <strong style={{ color: 'var(--primary-color)' }}>AI:</strong> {bot.content}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div style={{
        padding: 'var(--spacing-lg)',
        borderTop: '1px solid var(--gray-200)',
        background: 'white',
        borderRadius: '0 0 var(--radius-lg) var(--radius-lg)'
      }}>
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
          <input
            value={prompt}
            type="text"
            placeholder="Ask me anything you'd like to learn..."
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            style={{
              flex: 1,
              padding: 'var(--spacing-md)',
              border: '2px solid var(--gray-200)',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem'
            }}
          />
          <button
            className="btn btn-primary"
            onClick={sendMessage}
            disabled={loading || !prompt.trim()}
            style={{
              padding: 'var(--spacing-md) var(--spacing-lg)',
              minWidth: '100px'
            }}
          >
            {loading ? '⏳' : '📤'} Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIChatting;
