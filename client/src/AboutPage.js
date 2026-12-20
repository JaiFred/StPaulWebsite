//Hooks
import { Link, Navigate, Routes, Route } from 'react-router-dom'
import { ParallaxBanner, ParallaxBannerLayer } from 'react-scroll-parallax';

//Components
import { BackHomeButton } from './BackHomeButton/BackHomeButton'

// CSS
import './AboutPage.scss'
import PastorBrown from "./images/Pastor.webp"
import Church from "./images/StPaulBaptistChurch.JPG"
import ChurchPlaceholder from "./images/ChurchPicture.jpeg"
import PastorHarvey from "./images/Rev Daniel Harvey, Jr..jpg"

// Child Component of App.js

function AboutPage(){

    // const PastorBullock = "https://st-paul-baptist-website-uploads.s3.amazonaws.com/Pastorpic.JPG"
    //const ChurchPlaceholder = "https://st-paul-baptist-website-uploads.s3.amazonaws.com/ChurchPicture.jpeg"
    const PastorHarvey = "https://st-paul-baptist-website-uploads.s3.us-east-1.amazonaws.com/Rev+Daniel+Harvey%2C+Jr..jpg"
    // console.log({PastorBrown})
    return(
        <ParallaxBanner style={{ aspectRatio: 'auto' }}>
            <ParallaxBannerLayer image={Church} speed={45} className="about-page-background-container"/>
                <ParallaxBannerLayer className={'about-page-background'}>
                    <div className='about-page text-center'>
                        <h3 className='about'>About</h3>
                        <h1 className='about-page-title'>St Paul Baptist Church</h1>
                        
                        <section>
                            <div className="welcome-container">
                                <h2 className='welcome'>Welcome</h2>
                                <p className='welcome-message'>
                                    St. Paul Baptist Church welcomes you. We invite you to come and share in worship with us in the scripture of 1 Peter 2:9 "A people of praise and service".
                                </p>
                                <p>Welcome, Welcome, Welcome!</p>
                            </div>
                        </section>
                        
                        {/* Pastors */}
                        <div className="pastor-info-container">
                            <ul className="pastor-pictures">
                                {/* <li>
                                    <div className="pastor-picture pastor-brown" style={{ backgroundImage: `url(${PastorBrown})` }}></div>
                                    <h5>Rev. Robert D. Brown<br />&<br /> Pastor Kim Bullock</h5>
                                </li> */}
                                <li>
                                    <div className="pastor-picture church-picture" style={{ backgroundImage: `url(${PastorHarvey})` }}></div>
                                    <h5>Rev. Daniel Harvey Jr.</h5>
                                </li>
                            </ul>
                        </div>
                        <section>
                            <h2 className='section-title our-mission-title'>From My Heart to Yours</h2>
                            <h3 className='section-subheading'>“Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ.”
— Philippians 1:6 (KJV)</h3>
                            <p className='our-mission-message'><i><b>My Dear St. Paul Baptist Church Family, </b>

What a blessing it is to finally be able to call you my church family!

As I sit and reflect upon this moment in my life and ministry, my heart is filled with gratitude to God. Of all the places He could have led me, He chose to bring our paths together, and for that, I am truly thankful. I do not take this opportunity lightly, nor do I take for granted the privilege of being called to serve as your pastor.

From the bottom of my heart, thank you for welcoming me and my family into yours. Your prayers, your kindness, your love, and your confidence in me mean more than words can adequately express.

As we begin this journey together, I want you to know a little about my heart. I desire to be more than the person who stands behind the pulpit on Sunday mornings. I want to know you, hear your stories, celebrate your victories, share in your joys, and walk with you through life’s difficult moments. I want to laugh with you, cry with you, pray with you, and grow with you. I want to be a pastor who is present, approachable, compassionate, and committed to your spiritual well-being.

I come to St. Paul not believing that I have all the answers, but knowing that we serve a God who does. I come with a willing heart, a listening ear, and a genuine desire to serve. I look forward not only to what I can pour into your lives, but also to what God will pour into my life through each of you.

I recognize that I am stepping into a church with a rich history, precious memories, faithful servants, and generations of people who have sacrificed to make St. Paul what it is today. I honor those who have come before me, and I look forward to building upon the foundation they have faithfully laid.

Church family, I cannot promise that every day of our journey will be easy, but I can promise to seek God’s face, remain faithful to His Word, pray for you, love you, and give my very best in serving you.

All I ask is that you pray for me, be patient with me, grow with me, and allow us the opportunity to build meaningful relationships with one another. Remember, this is not simply my journey; this is our journey together.

I am excited about the memories we will create, the lives we will touch, the souls we will reach, and the great things we will witness God do in and through St. Paul Baptist Church.

As I begin this new chapter, please know that I come with a heart full of love and a spirit filled with expectation. I believe there is something beautiful about what God is bringing together in this season.

St. Paul, thank you for making room in your hearts for me and my family. There is already room in our hearts for you.

I love you, I appreciate you, and I count it both a blessing and an honor to call myself your pastor.
</i></p>
<p>With a grateful heart and genuine love,</p>
<p><i><b>Rev. Daniel Dexter Harvey, Jr.
</b></i></p>
<p><b>Pastor-Elect</b></p>
<p>St. Paul Baptist Church</p>
                        </section>
                        <section>
                            <h2 className='section-title prayer-request-title'>Prayer Request</h2>
                            <p className='prayer-request-message'>
                                We believe that the door to salvation is always open and so are the doors to our church. Our mission is to be fully devoted to Jesus by opening our arms to those in search of the truth. We show God’s love and concern for our fellow man at every opportunity. Through works of charity and opening our doors to listen and love, we feel that we are walking in the footsteps of Jesus Christ.
                            </p>
                            <div className="prayer-request">
                                <Link to='/prayer_requests' className="prayer-request-button">
                                    Click here if you'd like to submit a prayer request
                                </Link>
                            </div>
                        </section>
                        <section className="section-large">
                            <h2 className="section-title history-title">History</h2>
                            <p className="history-message text-start">
                            The record reads in the year of our Lord 1887, the members of Providence Baptist Church, Beulahville, Virginia set out to organize what is now the St. Paul Baptist Church located near Globe, Virginia in King William County. Having been called upon by the members of the St. Paul Church, Brother Horace Roane, did accordingly, on the 6th day of October in the year of the Lord 1887, after due examination, proceeded by prayer and imposition of hands, the members did set apart and ordain the said brother to the full work of the Gospel Ministry, the work, whereunto, we trust he has been called by the Great Head of the Church.
                            Thus began the St. Paul Baptist Church under the leadership of its first Pastor, Rev Horace Roane, assisted by the following officers: Brother Henry Taylor, Sr., Brother Jack Gwathmey, and Brother Abraham Garlick.
                            </p> 
                            <p className="history-message text-start">The first membership was small, but from the beginning, the church realized its primary function was to teach the members to serve God and to do extensive missionary work.

                            The first members of the church were Abraham Garlick, Henry Taylor, Sr., Jack Gwathmey, Langston Taylor, Octavia Baylor, Lucy Taylor, Polly Nelson, Corral Garlick, Sally Nelson, Lucy Gwathmey, Shack Tunkett, Octaven Temple, Gracie Pollard, Adeline Trent, Pat Trent, Blanche Nelson, and Thomas Jackson.

                            Records of the church beginning with the early 1900's through the early 1950's are no longer available, thus some information for that period is rather vague. It is known that Rev. Horace Roane died in 1906 and there were two ministers who served during the period from 1906 to 1914. The two ministers were Rev. Armstead Robinson followed by Rev. A.H. Gallup.
                            In the early 1900's more Deacons were added.
                            </p>
                            <p className="history-message text-start">The new Deacons were: Patrick Trent, Wallace Nelson, Govern Garlick, Henry Gwathmey, and Lee Berkeley. Rev. Washington Henry became the fourth minister in 1914 and served until 1920. A building program was started under Rev. Henry's leadership. Building materials were purchased to build a new church, but there was a fire and this dream was destroyed, but not the faith and hopes of these people of God. In 1920, Rev Harvey Johnson was called and became the fifth Pastor.The members worked hard to raise funds and under the leadership of Rev. Johnson a beautiful and larger church was erected. From the time to time more Deacons were added. In 1925, David Powell, James Coleman, Burley Cosby, William Anderson, and Nelson Brown were ordained. In 1941 Willie Pollard and James E.Powell were ordained. In 1956 Roscoe Gwathmey and Joseph Holmes were ordained, and in 1978 Harden E. Gwathmey was ordained The Rev. Elijah Hill was the sixth Pastor followed by Rev. E.R Know, Rev. J. L. Davenport, Rev.Silas Holmes, Rev. Samuel Jones and our present Pastor, Rev. Robert D. Brown who began his pastorate in 1970. In, 1963, during the pastorate of Rev. Silas Holmes, there was a split in the church, and some of the members went with Rev, Holmes and organized the first Baptist Church at Epworth, Virginia. Under the leadership of our present pastor, Rev. Robert Brown there has been extensive growth in the church, financially and spiritually.
                            </p>
                           <p className="history-message text-start"> St. Paul has become a beacon in the community through its outreach programs to black, white, young and old: the Senior Citizens program, Girl Scouts, Bible study missionary work, the Pamunkey Baptist Association, the Church School, recreational activities and civic work.
                           </p>
                        </section>

                        <BackHomeButton className="mb-5"/>
                    </div>
            </ParallaxBannerLayer>
        </ParallaxBanner>
    )
}

export default AboutPage