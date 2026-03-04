import Footer from "./footer";
import Header from "./header";
import image from "./img/ice3.jpg";
function About() {
  return (
    <>
      <Header />
      <div className="about">
        <div className="container">
          <div>
            {" "}
            <img src={image} alt="img"></img>
          </div>

          <div className="text">
            <h4>Our About us</h4>
            <h2>Little About Me</h2>

            <p>
              We are focused on giving you what is trending and needful for your
              online presence and so we focus on building powerful tools,
              features and plugins that are actually need for your business.
            </p>


            <p>
              We are focused on giving you what is trending and needful for your
              online presence and so we focus on building powerful tools,
              features and plugins that are actually need for your business.
            </p>

            <p>
              We are focused on giving you what is trending and needful for your
              online presence and so we focus on building powerful tools,
              features and plugins that are actually need for your business.
            </p>

            <p>
              These will make you enjoy all the benefits of installing a
              powerful theme with functional codes through an easy to build
              WordPress tool kit. These will make you enjoy all the benefits of
              installing a tool kit.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
export default About;
