import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Navigation from './components/Navigation'
import Banner from './components/Banner'
import NewArrival from './components/NewArrival'
import content from './data/content.json';
import Category from './components/Category'
import Footer from './components/Footer'
import { fetchCategories } from './Api/fetchCategories'
import { useDispatch } from 'react-redux'
import { loadCategories } from './components/Store/Features/category'
import { setLoading } from './components/Store/Features/Common'
import ChatBot from './pages/Chatbot'

function App() {
  const [count, setCount] = useState(0)

  const dispatch = useDispatch();
  dispatch(setLoading(true));


  useEffect(() =>{
    fetchCategories().then(res =>{
      console.log("Categories", res);
      dispatch(loadCategories(res));
    }).catch(err =>{

    }).finally(()=>{
      dispatch(setLoading(false));
    })
  },[dispatch]);

  return (
    <>
      <div>
        {/* <h1 className=' text-white'>hello</h1> */}
        <Banner/>
        <NewArrival/>
        {content?.pages?.shop?.sections && content?.pages?.shop?.sections?.map((item, index) => <Category key={item?.title+index} {...item} />)}
        <Footer content={content?.footer} />
        {/* <ChatBot /> */}
      </div>
      
    </>
  )
}

export default App
