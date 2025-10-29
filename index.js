import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return (
    <>
      <div className="App">
        {/* Navigation Bar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">My First React Project</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 className="text-center mt-4">Welcome to the World of React!</h1>

        {/* Cards */}
        <div className="d-flex justify-content-around mt-5">
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>This is the first card.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>This is the second card.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 3</Card.Title>
              <Card.Text>This is the third card.</Card.Text>
            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  );
}

export default App;
