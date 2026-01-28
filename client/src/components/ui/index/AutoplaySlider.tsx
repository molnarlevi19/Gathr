import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import hug from '@/client/src/assets/images/autoplay/hug.png';
import brady from '@/client/src/assets/images/autoplay/my_man_brady.jpg';
import running from '@/client/src/assets/images/autoplay/running.jpg';
import us from '@/client/src/assets/images/autoplay/us.jpg';
import volunteer from '@/client/src/assets/images/autoplay/volunteer.jpg';

function AutoPlay() {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2500,
        autoplaySpeed: 0,
        cssEase: 'linear',
    };

    const sliderImages = [
        {src: hug, alt: 'hug'},
        {src: brady, alt: 'brady'},
        {src: running, alt: 'running'},
        {src: us, alt: 'us'},
        {src: volunteer, alt: 'volunteer'},
    ];

    return (
        <div className="slider-container">
            <Slider {...settings}>
                {sliderImages.map((image, index) => (
                    <div key={index}>
                        <img
                            src={image.src}
                            className="w-full h-84 object-cover block"
                            alt={image.alt}
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
}

export default AutoPlay;
