import Container from "../components/Container"
import Image from "../components/Image"
import heroVisual from "../assets/heroVisual.png"

const Banner = () => {
  return (
    <div className="bg-[#0A0F1C]">
      <Container>
        <div className="py-27.5">
          <Image className={"mx-auto"} imgSrc={heroVisual}/>
        </div>
      </Container>
    </div>
  )
}

export default Banner