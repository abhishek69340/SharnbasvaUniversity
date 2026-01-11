import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {

  let photo1 = "data:image/jpeg;base64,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";
  let photo2 = "data:image/jpeg;base64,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";
  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -50) {
      tx -= 25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    } 
    slider.current.style.transform = `translateX(${tx}%)`;
  };

  return (
    <div className="testimonials">
      <img
        src={next_icon}
        alt=""
        className="next-btn"
        onClick={slideForward}
      />
      <img
        src={back_icon}
        alt=""
        className="back-btn"
        onClick={slideBackward}
      />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={photo1} alt="" />
                <div>
                  <h3>Abhishek Pawar</h3>
                  <span>Shahabad, KALABURGI</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Sharnbasva University was one of
                the best decisions I’ve ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>Pratham</h3>
                  <span>KALABURGI</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Sharnbasva University was one of
                the best decisions I’ve ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={photo2} alt="" />
                <div>
                  <h3>Ventakesh</h3>
                  <span>KALABURGI</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Sharnbasva University was one of
                the best decisions I’ve ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>Gunduraj</h3>
                  <span>Shahabad, KALABURGI</span>
                </div>
              </div>
              <p>
                Choosing to pursue my degree at Sharnbasva University was one of
                the best decisions I’ve ever made. The supportive community,
                state-of-the-art facilities, and commitment to academic
                excellence have truly exceeded my expectations.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
