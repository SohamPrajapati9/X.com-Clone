import { useState } from 'react';
import {images} from './assets/images.js';

function App() {

  const [tweets, setTweets] = useState([
    {
      id: 1,
      name: 'Het 16-8',
      handle: '@acoustic_kid',
      time: '12m',
      text: 'Huhh!!??? Kya bol ra hai',
      pfpFeed: images.het
    },
    {
      id: 2,
      name: 'Rizzi Cha',
      handle: '@predator',
      time: '50m',
      text: 'Mai moral support ke liye hu.',
      pfpFeed: images.rishi,
    },
    {
      id: 3,
      name: 'Sid Sakariya',
      handle: '@body_builder',
      time: '2h',
      text: 'Guyzzz!! Hackathon jaate.',
      pfpFeed: images.siddh,
    }
  ])

  const [newTweet, setNewTweet] = useState('')

  const handleTweetChange = (e) => {
    const text = e.target.value
    setNewTweet(text)
  }

  const handleSubmitTweet = () => {
    if (newTweet.trim()) {
      const tweet = {
        id: tweets.length === 0 ? 1 : tweets[tweets.length - 1].id + 1,
        name: '🍜z hallucination',
        handle: '@_shubhprajapati',
        time: 'now',
        text: newTweet,
        pfpFeed: images.profilePhoto
      }
      setTweets([tweet, ...tweets])
      setNewTweet('')
    }
  }

  return (
    <div className='App'>
      <div className='HomeTab'>
        <div className='sideBar'>
          <img src={images.xIcon} className='Logo' alt="X Logo"/>

          <div className='pageSelection'>
            <img src={images.home} className='Icon' alt="Home"/>
            <div className='PageSelectionText'>Home</div>
          </div>
          <div className='pageSelection'>
            <img src={images.expolore} className='Icon' alt="Explore"/>
            <div className='PageSelectionText'>Explore</div>
          </div>
          <div className='pageSelection'>
            <img src={images.notification} className='Icon' alt="Notifications"/>
            <div className='PageSelectionText'>Notifications</div>
          </div>
          <div className='pageSelection'>
            <img src={images.message} className='Icon' alt="Messages"/>
            <div className='PageSelectionText'>Messages</div>
          </div>
          <div className='pageSelection'>
            <img src={images.bookmark} className='Icon' alt="Bookmarks"/>
            <div className='PageSelectionText'>Bookmarks</div>
          </div>
          <div className='pageSelection'>
            <img src={images.list} className='Icon' alt="Lists"/>
            <div className='PageSelectionText'>Lists</div>
          </div>
          <div className='pageSelection'>
            <img src={images.profile} className='Icon' alt="Profile"/>
            <div className='PageSelectionText'>Profile</div>
          </div>
          <div className='pageSelection'>
            <img src={images.more} className='Icon' alt="More"/>
            <div className='PageSelectionText'>More</div>
          </div>

          <div className='PostButton'>
            <button className='postButton'>Post</button>
          </div>

          <div className="profileBox">
            <div className="profileDetails">
              <img src={images.profilePhoto} className="pfp" alt="Profile"/>
              <div className="profileText">
                <div className="profileName">🍜z hallucination</div>
                <div className="profileUsername">@_shubhprajapati</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='Feed'>
        <div className='FeedSelector'>
          <div className='FeedSelectorText'>For You</div>
          <div className='FeedSelectorText'>Following</div>
        </div>

        <div className="FeedArea">
          <img src={images.profilePhoto} className="pfpFeed" />
            <div className="writeMyTweetArea">
              <textarea className="writeMyTweetTextArea" placeholder="What's happening?" value={newTweet} onChange={handleTweetChange}/>
              <div className="writeMyTweetButton">
                <button className="TweetButton" onClick={handleSubmitTweet}>
                  Post
                </button>
              </div>
            </div>
          </div>

          <div className="allPosts">
            {tweets.map(tweet => (
              <div key={tweet.id} className="tweet">
                <img src={tweet.pfpFeed} className="pfpFeed small" />
                <div>
                  <div className="tweet-header">
                    <span className="tweet-name">{tweet.name}</span>
                    <span className="tweet-handle">{tweet.handle}</span>
                    <span className="tweet-time">· {tweet.time}</span>
                  </div>
                  <p className="tweet-text">{tweet.text}</p>
                  <div className="tweet-actions">
                    <button>
                      <img src={images.like}/>
                    </button>
                    <button>
                      <img src={images.reply}/>
                    </button>
                    <button>
                      <img src={images.retweet}/>
                    </button>
                    <button>
                      <img src={images.share}/>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>


      <div className='Search'>
        <div className='SearchBar'>
          <img src={images.search} className='searchIcon' />
          <input type='text' placeholder='Search' className='SearchInput'/>
        </div>
        <div className='WhatzHappeningz'>
          <div className='WhatzHappeningzText'>
          What's Happening
          </div>
          <div className='ListOfTopics'>

            <div className='Topics'>
              <div className='ListOfTopicsText'>
                <div className='Genre'>
                  For You • Trending
                </div>
                <div className='Context'>
                  #HireMe
                </div>
                <div className='NoOfTweets'>
                  242.5K Posts
                </div>
              </div>
              <img src={images.more2} className='moreIcon2'/>
            </div>

            <div className='Topics'>
              <div className='ListOfTopicsText'>
                <div className='Genre'>
                  Trending
                </div>
                <div className='Context'>
                  #SoupPrajapati
                </div>
                <div className='NoOfTweets'>
                  11.6K Posts
                </div>
              </div>
              <img src={images.more2} className='moreIcon2'/>
            </div>

            <div className='Topics'>
              <div className='ListOfTopicsText'>
                <div className='Genre'>
                  Tech • Trending
                </div>
                <div className='Context'>
                  #NoAI
                </div>
                <div className='NoOfTweets'>
                  6K Posts
                </div>
              </div>
              <img src={images.more2} className='moreIcon2'/>
            </div>

            <div className='Topics'>
              <div className='ListOfTopicsText'>
                <div className='Genre'>
                  Music • Trending
                </div>
                <div className='Context'>
                  #WakeUpFilthy
                </div>
                <div className='NoOfTweets'>
                  560K Posts
                </div>
              </div>
              <img src={images.more2} className='moreIcon2'/>
            </div>

            <div className='ShowMore'>
              Show more
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default App
{/* the like side bar options */}
{/* this is for the like button which is blow the more */}
{/* profile details */}
