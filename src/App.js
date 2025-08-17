import React from "react";
import EmployeeList from "./EmployeeList";
import { Container, Typography } from "@mui/material";

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Employee Management
      </Typography>
      <EmployeeList />
    </Container>
  );
}

export default App;
