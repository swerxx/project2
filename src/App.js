import logo from "./logo.svg";
import wix from "./wix.svg";
import tv from "./tv.svg";
import tel from "./tel.svg";
import iconspan from "./iconhamburger.png";
import opa from "./opa.avif";
import bg from "./bg.avif";
import swan from "./swan.avif";
import quotation from "./quotation.png";
import opa2 from "./opa2.avif";
import "./App.css";

function App() {
  return (
    <div className="App">
      <section>
        <header>
          <img src={wix} alt="" />
          <div className="tv">
            <button className="btn1">
              <img width={"24px"} src={tv} alt="" />
            </button>
            <button>
              <img width={"14px"} src={tel} alt="" />
            </button>
          </div>
          <div className="text-container">
            <p>Нажмите Редактировать, чтобы создать свой сайт</p>
            <p>
              <a href="#">Подробнее</a>
            </p>
          </div>
          <button className="btn">Редактировать</button>
          <img className="span-img" width={"26px"} src={iconspan} alt="" />
        </header>
      </section>
      <section className="sc-1">
        <div className="top">
          <div className="container">
            <h1>K. Griffith</h1>
            <ul>
              <li>APPEARANCES</li>
              <li>BOOKS</li>
              <li>NEWS</li>
              <li>ABOUT</li>
              <li>CONTACT</li>
            </ul>
          </div>
          <div className="container2">
            <img className="opa" src={opa} alt="" />
            <div className="container2-1">
              <h1>Kayla Griffith</h1>
              <h6>Award Winning Author</h6>
            </div>
          </div>
        </div>
        <div className="bottom">
          <img className="bg" src={bg} alt="" />
          <div className="container">
            <div className="left">
              <div className="sariq">
                <p>New Release</p>
              </div>

              <div className="text-container">
                <h1 className="the-swan">The Swan Isle (2035)</h1>
                <p className="the-swan-b">
                  I'm a paragraph. Click here to add your own text and edit me.
                  It’s easy. Just click “Edit Text” or double click me to add
                  your own content and make changes to the font. I’m a great
                  place for you to tell a story and let your users know a little
                  more about you.
                </p>
                <p className="the-swan-bb">Order Now</p>
              </div>
              <div className="btn-container">
                <button>Amazon</button>
                <button>Google</button>
                <button>ibooks</button>
              </div>
            </div>
            <div className="right">
              <img width={"330px"} src={swan} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="sc-2">
        <h1 className="h1">Praise & Reviews</h1>
        <div className="sariq2"></div>
        <div className="card-container">
          <div className="cards">
            <img src={quotation} alt="" />
            <span className="span1">
              I'm a paragraph. Click here to add your own text and edit me. It’s
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I’m a great place for you to
              tell a story and let your users know a little more about you.
            </span>
            <span className="span2">
              {" "}
              ‘Swan Isle’ is Griffith's best writing yet” The Times Book Review
            </span>
            <span className="span3"></span>
          </div>
          <div className="cards">
            <img src={quotation} alt="" />
            <span className="span1">
              I'm a paragraph. Click here to add your own text and edit me. It’s
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I’m a great place for you to
              tell a story and let your users know a little more about you.
            </span>
            <span className="span2">
              {" "}
              ‘Swan Isle’ is Griffith's best writing yet” The Times Book Review
            </span>
            <span className="span3"></span>
          </div>
          <div className="cards">
            <img src={quotation} alt="" />
            <span className="span1">
              I'm a paragraph. Click here to add your own text and edit me. It’s
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I’m a great place for you to
              tell a story and let your users know a little more about you.
            </span>
            <span className="span2">
              {" "}
              ‘Swan Isle’ is Griffith's best writing yet” The Times Book Review
            </span>
            <span className="span3"></span>
          </div>
        </div>
      </section>
      <section className="sc-3">
        <div className="text-container">
          <h1>See Upcoming Appearances</h1>
          <p>
            I'm a paragraph. Click here to add your own text and edit me. It's
            easy.
          </p>
        </div>
        <div className="cards-container">
          <div className="cards">
            <p>
              January 31st 2035, The Good Read Club, Online Conversation with
              Kayla Griffith, 8PM - 9PM EST
            </p>
            <button>Join</button>
          </div>
          <div className="cards">
            <p>
              January 31st 2035, The Good Read Club, Online Conversation with
              Kayla Griffith, 8PM - 9PM EST
            </p>
            <button>Join</button>
          </div>
          <div className="cards">
            <p>
              January 31st 2035, The Good Read Club, Online Conversation with
              Kayla Griffith, 8PM - 9PM EST
            </p>
            <button>Join</button>
          </div>
        </div>
      </section>
      <section className="sc-4">
        <img className="opa2" src="" alt="" />
        <div className="container">
          <div className="card">
            <h1> About Kayla Griffith</h1>
            <p>
              I'm a paragraph. Click here to add your own text and edit me. It’s
              easy. Just click “Edit Text” or double click me to add your own
              content and make changes to the font. I’m a great place for you to
              tell a story and let your users know a little more about you.
            </p>
            <button>Read More</button>
          </div>
        </div>
      </section>
      <footer>
        <p>© 2035 by K.Griffith. Powered and secured by Wix</p>
      </footer>
    </div>
  );
}

export default App;
