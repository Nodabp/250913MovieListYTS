import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

export default function ImgSlide({ img }) {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 2,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    return (
        <div className="w-full mb-6 px-4">
            <Slider {...settings}>
                {img.map((src, index) => (
                    <div key={index} className="px-2">
                        <img
                            src={src}
                            alt={`slide-${index}`}
                            className="h-48 w-full object-cover rounded-lg shadow-md"
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
}