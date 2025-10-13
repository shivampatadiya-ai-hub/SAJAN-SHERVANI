
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect, useRef } from 'react';

const CHATBOT_WELCOME_MESSAGE = "Hello there! I'm the SAJAN AI Assistant, your personal guide to our collections. I can help with questions about our products, services, or how to get in touch. Please select an option below to get started.";

const CHATBOT_QA = [
  {
    question: "What kind of products do you offer?",
    answer: "We offer a premium collection of ethnic menswear, including Sherwani, Indo Western, Koti Kurta, Jodhpuri, and Blazers. You can explore them all on our Collections page!"
  },
  {
    question: "Do you offer custom tailoring?",
    answer: "Yes, we do! We provide a bespoke custom tailoring service to ensure a perfect fit for your garment. It's one of our key features."
  },
  {
    question: "What are your business hours?",
    answer: "Our store is open from Monday to Saturday, 11:00 AM to 9:00 PM."
  },
  {
    question: "Where is your store located?",
    answer: "You can find us at: Sajan sherwani, Varachha Main Rd, Anjana Society, Adarsh Society, Ram Nagar, Hirabaugh, Surat, Gujarat 395006."
  },
  {
    question: "How can I contact you?",
    answer: "You can call or WhatsApp us at +91 78749 65120, or email us at akparmar7874@gmail.com. We'd love to hear from you!"
  }
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: CHATBOT_WELCOME_MESSAGE,
      suggestions: CHATBOT_QA,
    },
  ]);
  const [askedQuestions, setAskedQuestions] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleQuestionSelect = (qa) => {
    // Add the newly asked question to state
    const updatedAskedQuestions = [...askedQuestions, qa.question];
    setAskedQuestions(updatedAskedQuestions);

    // Disable suggestions on previous messages for a cleaner UI
    const updatedMessages = messages.map(m => ({ ...m, suggestions: undefined }));

    setMessages([...updatedMessages, { sender: 'user', text: qa.question }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { sender: 'bot', text: qa.answer }]);

      // Determine remaining suggestions for the follow-up
      const remainingSuggestions = CHATBOT_QA.filter(
        q => !updatedAskedQuestions.includes(q.question)
      );

      // Add a follow-up message with the remaining suggestions, or a closing message if none are left
      setTimeout(() => {
        if (remainingSuggestions.length > 0) {
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: "Is there anything else I can help with? Feel free to ask another question from the list.",
                suggestions: remainingSuggestions,
            }]);
        } else {
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: "Looks like we've covered all the main topics! If you have more questions, feel free to contact us directly via WhatsApp or the contact form.",
            }]);
        }
      }, 800);
      
    }, 1500);
  };

  return (
    _jsxs(React.Fragment, {
      children: [
        _jsxs("div", {
          className: `fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-80 md:w-96 h-[60vh] sm:h-auto sm:max-h-[70vh] bg-primary-dark border-2 border-accent/30 rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-50 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`,
          children: [
            _jsxs("header", {
              className: "bg-primary p-4 flex justify-between items-center border-b border-accent/20 flex-shrink-0",
              children: [
                _jsx("h3", {
                  className: "font-serif text-accent text-lg",
                  children: "SAJAN AI Assistant"
                }),
                _jsx("button", {
                  onClick: () => setIsOpen(false),
                  className: "text-2xl text-light-cream hover:text-accent transition-colors duration-200 leading-none",
                  children: "\xD7"
                })
              ]
            }),
            _jsxs("div", {
              className: "flex-grow p-4 space-y-4 overflow-y-auto",
              children: [
                messages.map((msg, index) => (
                  _jsxs("div", {
                    children: [
                      _jsx("div", {
                        className: `flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`,
                        children: _jsx("div", {
                          className: `max-w-[85%] p-3 rounded-lg shadow-md ${msg.sender === 'user' ? 'bg-accent/90 text-primary font-medium' : 'bg-primary text-light-cream'}`,
                          children: msg.text
                        })
                      }),
                      msg.suggestions && msg.suggestions.length > 0 && (
                        _jsx("div", {
                          className: "mt-3 flex flex-col items-start space-y-2 animate-fade-in-up",
                          children: msg.suggestions.map((qa, i) => (
                            _jsx("button", {
                              onClick: () => handleQuestionSelect(qa),
                              className: "w-auto max-w-full text-left text-sm p-2 bg-primary border border-accent/30 rounded-lg hover:bg-accent/20 transition-colors duration-200 text-light-cream",
                              children: qa.question
                            }, i)
                          ))
                        })
                      )
                    ]
                  }, index)
                )),
                isTyping && (
                  _jsx("div", {
                    className: "flex justify-start",
                    children: _jsxs("div", {
                      className: "max-w-[80%] p-3 rounded-lg bg-primary text-light-cream flex items-center space-x-2",
                      children: [
                        _jsx("span", {
                          className: "block w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.3s]"
                        }),
                        _jsx("span", {
                          className: "block w-2 h-2 bg-accent rounded-full animate-bounce [animation-delay:-0.15s]"
                        }),
                        _jsx("span", {
                          className: "block w-2 h-2 bg-accent rounded-full animate-bounce"
                        })
                      ]
                    })
                  })
                ),
                _jsx("div", {
                  ref: chatEndRef
                })
              ]
            })
          ]
        }),
        _jsx("button", {
          onClick: () => setIsOpen(!isOpen),
          className: "fixed bottom-6 right-6 bg-accent text-primary p-4 rounded-full shadow-lg hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-accent transition-all duration-300 transform hover:scale-110 z-40",
          "aria-label": "Toggle chatbot",
          children: _jsx("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            className: "h-8 w-8",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            children: _jsx("path", {
              d: "M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"
            })
          })
        })
      ]
    })
  );
};

export default Chatbot;