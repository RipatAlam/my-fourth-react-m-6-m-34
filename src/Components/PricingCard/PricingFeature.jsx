import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeature = ({feature}) => {
    return (
        <p className='flex items-center gap-2 mt-4'><CircleCheckBig></CircleCheckBig>{feature}</p>
    );
};

export default PricingFeature;