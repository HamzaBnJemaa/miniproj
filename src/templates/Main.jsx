function Main({ children }) {
  return (
    <div style={{ 
      maxWidth: '100%', 
      padding: '1rem',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      backgroundColor: '#f5f7fa'
    }}>
      {children}
    </div>
  );
}

export default Main;
