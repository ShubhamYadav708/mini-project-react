import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
export default function InfoBox({info}) {
    const init_img="https://images.unsplash.com/photo-1749072324996-bf92cc49a978?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNsZWFyJTIwc2t5JTIwZ3JlZW58ZW58MHx8MHx8fDA%3D";
    const HOT_URL="https://images.unsplash.com/photo-1561647784-2f9c43b07a0b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8SG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL="https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAIN_URL="https://images.unsplash.com/photo-1599806112354-67f8b5425a06?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbnklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    return (
        <div className="InfoBox">
            <div className='CardContainer'>
            <Card sx={{ maxWidth: 345 }} style={{width:"400px"}}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity>80?RAIN_URL:(info.temp>15?HOT_URL:COLD_URL)}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}{info.humidity>80?<ThunderstormIcon/>:(info.temp>15?<SunnyIcon/>:<AcUnitIcon/>)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' } }component={"span"}>
                        <div>Temprature:{info.temp}&deg;C</div>
                        <div>Humidity:{info.humidity}</div>
                        <div>Min-temp:{info.tempMin}&deg;C</div>
                        <div>Max-temp:{info.tempMax}&deg;C</div>
                        <div>Feels like:{info.feelsLike}&deg;C</div>
                        <div>Weather:{info.weather}</div>
                    </Typography>
                </CardContent>
            </Card>
            </div>
        </div>
    );
}