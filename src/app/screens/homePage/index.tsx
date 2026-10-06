import {Container, Button, Box, Stack} from "@mui/material";

export default function HomePage(){
    return (
        <Container>
          <Stack>
            <h1>This is Homepage</h1>
            <Box style={{marginBottom: "10px"}}>
              <Button variant="contained">BASIC</Button>
            </Box>
            <Box style={{marginBottom: "10px"}}>
              <Button color={"secondary"} variant="contained">HELPER</Button>
            </Box>
            
          </Stack>
        
        </Container>
    )
}