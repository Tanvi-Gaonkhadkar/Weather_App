import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"

export default function InfoBox({info}) {
    let weatherImage;

    if (info.temp < 15) {
        // Cold/Winter
        weatherImage = "https://tse2.mm.bing.net/th/id/OIP.VxCb-RxD9zT_OLd4mBVA5AHaEt?pid=Api&P=0&h=180";
    } else if (info.temp <= 30) {
        // Sunny
        weatherImage = "https://png.pngtree.com/thumb_back/fw800/background/20230930/pngtree-immersive-3d-depiction-of-sunny-weather-with-clouds-image_13534870.png";
    } else {
        // Hot/Rainy
        weatherImage = "https://tse3.mm.bing.net/th/id/OIP.87wkyA0ZyhEFLfVvhyNLngHaEK?pid=Api&P=0&h=180";
    }

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={weatherImage}
                        title="Weather Image"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            <p>Temperature={info.temp}&deg;C</p>
                            <p>Humidity={info.humidity}</p>
                            <p>Min Temp={info.tempMin}</p>
                            <p>Max Temp={info.tempMax}</p>
                            <p>The weather can be described as {info.weather} </p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

