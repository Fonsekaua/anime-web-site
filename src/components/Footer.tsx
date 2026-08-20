import React from 'react'
import List from './List'
import { BsInstagram, BsTwitter, BsYoutube } from 'react-icons/bs';

const Footer = () => {
  return (
    <footer className='w-full *:w-full text-zinc-950'>
      <div className='bg-white flex items-center justify-center'>
        <section className='container py-10'>
          <div className='flex items-start justify-between'>
            <div>
              <List
                title='SOSO NO FRIEREN'
                lines={['Official anime portifolio site dedicated to Sousou no Frieren. News, media, and more.', '© 2023 Sousou no frieren']}
              />
              <div className='flex items-center justify-start gap-3'>
                <BsTwitter size={24} />
                <BsInstagram size={24} />
                <BsYoutube size={24} />
              </div>
            </div>

            <div>
              <List
                title='NEWSLETTER'
                lines={['Stay updated with the latest news and exclusive content.']}
              />
              <form className='flex flex-col gap-2 *:rounded-sm *:p-2'>
                <input type="email" placeholder='Email' className='font-medium border-2 border-mist-400 bg-mist-200' />
                <button className='bg-linear-to-tl to-sky-500 from-blue-600 uppercase font-semibold text-white tracking-wider flex items-center justify-center'>
                  Subscrible
                </button>
              </form>
            </div>


            <div className='w-72 flex flex-col gap-2'>
              <h2 className='text-3xl font-semibold '>
                QUOTE
              </h2>
              <ul className='text-lg *:mb-5'>
                <li className='font-extralight'>{`"人は人生において、出会いと別れを繰り返し経験する。"`}</li>
                <li className='font-semibold'>Hito wa ne, deai ya wakare o kurikaeshinagara ikite iku.</li>
              </ul>
            </div>

            <div>
              <List title='MENU' lines={['Home']} />
              <span className='inline-block w-full h-1 bg-linear-to-tl to-sky-500 from-blue-600 rounded-full my-2'></span>
              <div className='flex gap-2 w-full justify-between *:text-lg '>
                <ul>
                  <li>News</li>
                  <li>About</li>
                  <li>Characters</li>
                  <li>Episodes</li>
                </ul>
                <ul>
                  <li>Gallery</li>
                  <li>Music</li>
                  <li>Merchandise</li>
                  <li>Contact</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

      </div>
      <div className='bg-linear-to-tl to-sky-500 from-blue-600 flex items-center justify-center'>
          <section className='container py-5'>
              <div className='w-full flex items-center justify-end text-white'>
                 <h2>Designer with love.</h2>
              </div>
          </section>
      </div>
    </footer>
  )
}

export default Footer;