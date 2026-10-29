import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

interface StatisticsType{
  group: string;
  success: number;
}

export default function Statistics(props: StatisticsType){
    const {group, success}=props;
    
    return <div className="static-frame">
        <Container> 
          <Stack className="info">
            <Stack className="static-box">
              <Box className="static-num">12</Box>
              <Box className="static-text">Restaurants</Box>
            </Stack>

            <Divider height="64" width="2" bg="#FFFFFF"/>

            <Stack className="static-box">
              <Box className="static-num">8</Box>
              <Box className="static-text">Experience</Box>
            </Stack>

            <Divider height="64" width="2" bg="#FFFFFF"/>

            <Stack className="static-box">
              <Box className="static-num">{success}</Box>
              <Box className="static-text">{group}</Box>
            </Stack>

            <Divider height="64" width="2" bg="#FFFFFF"/>

            <Stack className="static-box">
              <Box className="static-num">200+</Box>
              <Box className="static-text">Clients</Box>
            </Stack>
          </Stack>
        </Container>
        </div>
}