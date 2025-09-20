import React from 'react'
import ShinyText from './ShinyText'

const ImportShinyText = () => {
    return (
        <div>
            <ShinyText
                text="Discover internships that match your passion, gain hands-on skills, and connect with top companies ready to shape the future with you."
                disabled={false}
                speed={3}
                className='custom-class w-[700px] text-white text-2xl py-10'
            />
        </div>
    )
}

export default ImportShinyText
