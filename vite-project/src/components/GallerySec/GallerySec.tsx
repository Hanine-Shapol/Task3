
import { useState } from 'react'
import GallerySlider from '../GallerySlider/GallerySlider'
import './GallerySec.css'
const GallerySec = () => {
    const [activeFilter, setActiveFilter] = useState("all")
    return (
        <div className="GallerySec">
            <div className="BTNs">
                <button className={`filterBTN ${activeFilter==="all" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("all")
                }}>All</button>
                <button className={`filterBTN ${activeFilter==="Classroom" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("Classroom")
                }}>Classrooms</button>
                <button className={`filterBTN ${activeFilter==="Library" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("Library")
                }}>Library</button>
                <button className={`filterBTN ${activeFilter==="Science" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("Science")
                }}>Science Lab</button>
                <button className={`filterBTN ${activeFilter==="Computer" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("Computer")
                }}>Computer Lab</button>
                <button className={`filterBTN ${activeFilter==="Garden" ? "active" : ""}`} onClick={() => {
                    setActiveFilter("Garden")
                }}>Garden and Nature Area</button>
            </div>
            <div>
                {(activeFilter === "all" || activeFilter === "Classroom") && (
                    <GallerySlider 
                        title="Class rooms" 
                        description="Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement." 
                        images={[
                            "/assets/imgs/classroom1.png",
                            "/assets/imgs/classroom2.png",
                            "/assets/imgs/classroom3.png", 
                            "/assets/imgs/classroom4.png",
                            "/assets/imgs/AbstractDesignHed.png",
                        ]}
                    />
                )}
                {(activeFilter === "all" || activeFilter === "Library") && (
                    <GallerySlider 
                        title="Library" 
                        description="Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development." 
                        images={[
                            "/assets/imgs/Library1.png",
                            "/assets/imgs/Library2.png",
                            "/assets/imgs/Library3.png", 
                            "/assets/imgs/Library4.png",
                            "/assets/imgs/AbstractDesignHed.png",
                        ]}
                    />
                )}

                {(activeFilter === "all" || activeFilter === "Science") && (
                    <GallerySlider 
                        title="Science Lab" 
                        description="Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way." 
                        images={[
                            "/assets/imgs/Science1.png",
                            "/assets/imgs/Science2.png",
                            "/assets/imgs/Science3.png", 
                            "/assets/imgs/Science4.png",
                            "/assets/imgs/AbstractDesignHed.png",
                        ]}
                    />
                )}

                {(activeFilter === "all" || activeFilter === "Computer") && (
                    <GallerySlider 
                        title="Computer Lab"
description="Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills" 
                        images={[
                            "/assets/imgs/Computer1.png",
                            "/assets/imgs/Computer2.png",
                            "/assets/imgs/Computer3.png", 
                            "/assets/imgs/Computer4.png",
                            "/assets/imgs/AbstractDesignHed.png",
                        ]}
                    />
                )}
                {(activeFilter === "all" || activeFilter === "Garden") && (
                    <GallerySlider 
                        title="Garden and Nature Area" 
                        description="Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment." 
                        images={[
                            "/assets/imgs/Garden1.png",
                            "/assets/imgs/Garden2.png",
                            "/assets/imgs/Garden3.png", 
                            "/assets/imgs/Garden4.png",
                            "/assets/imgs/AbstractDesignHed.png",
                        ]}
                    />
                )}
            </div>
        </div>
    )
}

export default GallerySec