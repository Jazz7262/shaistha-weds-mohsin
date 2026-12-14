import React, { useCallback } from "react";
import "../styles/Timeline.css";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import timelineParticlesConfig from "../ts-particles-config-files/timeline-particles-config";

function Timeline() {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
      // <section id="timeline">
      //     <Particles
      //         id="timeline-ts-particles"
      //         init={particlesInit}
      //         options={timelineParticlesConfig}
      //     ></Particles>
      //     <div className="single-timeline">
      //         <h1 className="inshaallaah">Inshaallaah ...</h1>

      //         <div
      //             className="wrapper"
      //             data-aos="fade-up"
      //             data-aos-delay="100"
      //         >
      //             <div className="content">
      //                 <h1>Engagement Ceremony</h1>
      //                 <p>
      //                     On Thursday, 13<sup>th</sup> November, 2023,
      //                     <br />
      //                     24<sup>th</sup> Zil-Hajjah, 1445 Hijri,
      //                     <br />
      //                     After Namaaz -e- Zohar,
      //                     <br />
      //                     Time: 02:00 PM.
      //                 </p>
      //                 <h2>Venue:</h2>
      //                 <p>
      //                     International Function Hall,
      //                     <br /> 3<sup>rd</sup> road, SKD Colony,
      //                     <br /> Adoni.
      //                 </p>
      //             </div>
      //         </div>
      //     </div>
      // </section>

      <section id="timeline">
        <Particles
          id="timeline-ts-particles"
          init={particlesInit}
          options={timelineParticlesConfig}
        ></Particles>
        <div className="multi-timeline">
          <h1 className="inshaallaah">Inshaallaah ...</h1>
          <div className="wrapper">
            {/* shukrana excluded */}
            <>
              <div className="row">
                <div
                  className="col-lg-6 left next"
                  data-aos="fade-down"
                  data-aos-offset="200"
                >
                  <h1>Nikaah</h1>
                  <p>
                    On Sunday, 27<sup>th</sup> December, 2026,
                    <br />
                    18<sup>th</sup> Rajab-ul-Murajjab, 1448 Hijri,
                    <br />
                    Time: 11:45 AM.
                  </p>

                  <h2>Venue:</h2>
                  <p>
                    SKV Function Hall,
                    <br /> HBG Nagar,
                    <br /> Adoni.
                  </p>
                </div>
                <div
                  className="col-lg-6 right next"
                  data-aos="fade-down"
                  data-aos-offset="200"
                ></div>
              </div>
              <div className="row">
                <div
                  className="col-lg-6 left next"
                  data-aos="fade-down"
                  data-aos-offset="200"
                  data-aos-delay="100"
                ></div>
                <div
                  className="col-lg-6 right next"
                  data-aos="fade-down"
                  data-aos-offset="200"
                  data-aos-delay="100"
                >
                  <h1>Valima</h1>
                  <p>
                    On Monday, 28<sup>th</sup> December, 2026,
                    <br />
                    19<sup>th</sup> Rajab-ul-Murajjab, 1448 Hijri,
                    <br />
                    Time: 01:00 PM.
                  </p>
                  <h2>Venue:</h2>
                  <p>
                    Ibrahim Function Hall,
                    <br /> Ellarti Road,
                    <br /> Alur.
                  </p>
                </div>
              </div>
            </>
          </div>
        </div>
      </section>
    );
}

export default Timeline;
