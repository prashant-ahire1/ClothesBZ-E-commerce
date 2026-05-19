import React from 'react'
import Card from './Card'
import Jeans from '../assets/img/jeans.jpg'
import Shirts from '../assets/img/shirts.jpg'
import Tshirt from '../assets/img/tshirts.jpeg'
import dresses from '../assets/img/dresses.jpg'
import joggers from '../assets/img/joggers.jpg'
import kurtis from '../assets/img/kurtis.jpg'
import SectionHeading from './Section-Heading/SectionHeading'
import Carousel from "react-multi-carousel";
import { responsive } from '../utils/Section_constants.js'
import './css/NewArrival.css'

const items = [{
    'title': 'Jeans',
    imagePath: Jeans
}, {
    'title': 'Shirts',
    imagePath: Shirts
}, {
    'title': 'T-Shirts',
    imagePath: Tshirt
}, {
    'title': 'Dresses',
    imagePath: dresses
},
{
    'title': 'Joggers',
    imagePath: joggers
    // require('../assets/img/joggers.jpg')
},
{
    'title': 'Kurtis',
    imagePath: kurtis
    // require('../assets/img/kurtis.jpg')
}];

const NewArrival = () => {
    return (
        <>
            <SectionHeading title={'New Arrivals'} />
            <div className='flex items-center px-8 justify-around flex-wrap'>
                <Carousel
                    responsive={responsive}
                    autoPlay={false}
                    swipeable={true}
                    draggable={false}
                    showDots={false}
                    infinite={false}
                    partialVisible={false}
                    itemClass={'react-slider-custom-item'}
                    className='px-8'
                >
                    {items && items?.map((item, index) => <Card key={item?.title + index} title={item.title} imagePath={item.imagePath} />)}
                </Carousel>
            </div>
        </>
    )
}

export default NewArrival