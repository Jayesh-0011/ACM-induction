import React from 'react'
import GradientText from './GradientText'

const ImportGradiantText = () => {
    return (
        <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={8}
            showBorder={false}
            className="custom-class"
        >
        <h1 className='text-[50px]'>Kickstart Your Career with Real-World Experience</h1>
        </GradientText>
    )
}

export default ImportGradiantText
