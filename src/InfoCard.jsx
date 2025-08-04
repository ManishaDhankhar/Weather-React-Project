import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoCard.css';
export default function InfoCard({weatherInfo}){
  let img_rainy='https://images.unsplash.com/photo-1508881669417-574b54552d73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHJhaW55fGVufDB8fDB8fHww';
  let img_winter="https://images.unsplash.com/photo-1457269449834-928af64c684d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let sunny_img="https://images.unsplash.com/photo-1526066843114-f1623fde3476?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    return ( <div className='card'>
    <Card sx={{ maxWidth: 345 }}>
         <h3 style={{textAlign:"center"}}>{weatherInfo.city}</h3>
      <CardMedia
        sx={{ height: 140 }}
        image={weatherInfo.humidity>70?img_rainy:(weatherInfo.temp<15?sunny_img:img_winter)}
        
        title="weatther image"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} style={{textAlign:"center"}}>
          <p>Humidity: {weatherInfo.humidity}</p>
           <p>Temp: {weatherInfo.temp}</p>
            <p>Pressure: {weatherInfo.pressure}</p>
             <p>FeelsLike: {weatherInfo.feelsLike}</p>
            <p>From serene sunshine to the wild fury of a storm, the sky's mood is the constant and today weather is <i><b>{weatherInfo.weather}</b></i></p> 
        </Typography>
      </CardContent>
    </Card>
    </div>
  );
}