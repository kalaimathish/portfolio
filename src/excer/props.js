import image1 from '../img/ice1.jpg'


function Textpro(name){
    return(
        <>
    <img src={image1} alt='img' width={100} height={100}/>
    <h1>{name.image}</h1>
        <h1>Hello {name.text} </h1>
        </>
    )
}
function Mainpro(){
    return(
        <div>
        <Textpro text='kalai' />

        </div>
    )
}
export default Mainpro;
