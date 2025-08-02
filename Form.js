import React, { useState } from 'react';

function Form() {
  const [urll, setUrl] = useState('');
  const [validity, setValidity] = useState('');
  const [shortcode, setShortcode] = useState('');
  const [shortLink, setShortLink] = useState('');

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:5000/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: urll,
          validity: Number(validity),
          shortcode: shortcode,
        }),
      });

      const data = await response.json();
      setShortLink(data.shortLink);
    } catch (error) {
      console.error(error);
      alert('Error contacting server');
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2 style={{ color: '#1970ccff' }}>URL SHORTNER</h2>

        <input
          type="text"
          placeholder="Enter the big URL here..."
          value={urll}
          onChange={(e) => setUrl(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Enter the validity (in days)"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Enter shortcode"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSubmit} style={styles.button}>
          Submit
        </button>

        {shortLink && (
          <div style={styles.result}>
            <p><strong>Shortened URL:</strong> <a href={shortLink}>{shortLink}</a></p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f0f4f8',
  },
  box: {
    background: '#fff',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    width: '350px',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: '10px',
    margin: '10px 0',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },
  button: {
    padding: '10px 20px',
    background: '#1970ccff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '10px',
  },
  result: {
    marginTop: '20px',
    background: '#89c6e2ff',
    padding: '10px',
    borderRadius: '10px',
  },
};

export default Form;
