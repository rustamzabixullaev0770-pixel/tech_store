import React from 'react'
import getData from '../../Api/axiosInstance'
import { useQuery } from '@tanstack/react-query';
import ProductsCard from '../../Components/ProductsCard';
import PrimaryBtn from '../../Components/PrimaryBtn';
import { NavLink, useNavigate } from 'react-router-dom';

export default function ProductsHoma() {

    const navigate = useNavigate();


    const getProducts = async () => {
        const products = await getData.get('/products');
        return products.data
    };
    const { data, isLoading, error } = useQuery({
        queryKey: ['product'],
        queryFn: getProducts
    });


    const handleClick = (id) => {
        if (id) {
            console.error("Product ID undefined!");
            return;
        }
        navigate(`/shop/${id}`);
    };


    if (isLoading);
    if (error);

    return (
        <div className='max-w-[1440px] mx-auto'>
            <div className='px-36 py-12 flex flex-col gap-16'>
                <div className='flex justify-between items-center'>
                    <h3 className='text-5xl font-bold text-blue-800'>Yanada koproq mahsulotlar</h3>
                    <NavLink to='/shop'><PrimaryBtn text='Mahsulotlar' /></NavLink>
                </div>
                <hr className='border-2 border-blue-950' />
                <div className='grid grid-cols-4 gap-6'>
                    {
                        data?.slice(0, 12).map(product => (
                            <ProductsCard key={product.id} id={product.id} img={product.img} name={product.name} price={product.price} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
