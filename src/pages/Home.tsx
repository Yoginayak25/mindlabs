import Hero from '../sections/Hero';
import Industries from '../sections/Industries';
import Capabilities from '../sections/Capabilities';
import Products from '../sections/Product';
import Customers from '../sections/Customer';
import FeatureSection from '../sections/Feature';
import Testimonial from '../sections/Testimonial';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <main>
            <Hero />

            <div id="industries">
                <Industries />
            </div>

            <div id="capabilities">
                <Capabilities />
            </div>

            <div id="products">
                <Products />
            </div>

            <FeatureSection />

            <Customers />

            <Testimonial />

<Footer/>
        </main>
    );
};

export default Home;