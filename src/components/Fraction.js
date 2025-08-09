import React from 'react'
import './DisplayIcons.css'
import { FaC } from "react-icons/fa6";
import { PiBracketsRound } from "react-icons/pi";
import { TbPercentage } from "react-icons/tb";
import { BsFillBackspaceFill } from "react-icons/bs";
import { FaDivide } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FiX } from "react-icons/fi";
import { FaEquals } from "react-icons/fa6";
import { RiNumber7 } from "react-icons/ri";
import { RiNumber3 } from "react-icons/ri";
import { RiNumber2 } from "react-icons/ri";
import { RiNumber1 } from "react-icons/ri";
import { RiNumber4 } from "react-icons/ri";
import { RiNumber5 } from "react-icons/ri";
import { RiNumber6 } from "react-icons/ri";
import { RiNumber8 } from "react-icons/ri";
import { RiNumber9 } from "react-icons/ri";
import { Fa0 } from "react-icons/fa6";
import { SiComma } from "react-icons/si";

function Fraction({handleQuery}) {
    const buttons = [
        {
            belongs: 'clear',
            icons: <FaC />,
            color: 'maroon',
            disable: false
        },
        {
            belongs: 'bracket',
            icons: <PiBracketsRound />,
            color: '#26ff26',
            disable: true
        },
        {
            belongs: 'add',
            icons: <FaPlus />,
            color: '#26ff26',
            disable: true
        },
        {
            belongs: 'erase',
            icons: <BsFillBackspaceFill />,
            color: '#26ff26',
            disable: false
        },
        {
            belongs: '7',
            icons: <RiNumber7 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '8',
            icons: <RiNumber8 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '9',
            icons: <RiNumber9 />,
            color: 'white',
            disable: false
        },
        {
            belongs: 'minus',
            icons: <FaMinus />,
            color: '#26ff26',
            disable: true
        },
        {
            belongs: '4',
            icons: <RiNumber4 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '5',
            icons: <RiNumber5 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '6',
            icons: <RiNumber6 />,
            color: 'white',
            disable: false
        },
        {
            belongs: 'multiply',
            icons: <FiX />,
            color: '#26ff26',
            disable: true
        },
        {
            belongs: '1',
            icons: <RiNumber1 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '2',
            icons: <RiNumber2 />,
            color: 'white',
            disable: false
        },
        {
            belongs: '3',
            icons: <RiNumber3 />,
            color: 'white',
            disable: false
        },
        {
            belongs: 'divide',
            icons: <FaDivide />,
            color: '#26ff26',
            disable: false
        },
        {
            belongs: 'modulo',
            icons: <TbPercentage />,
            color: '#26ff26',
            disable: true
        },
        {
            belongs: '0',
            icons: <Fa0 />,
            color: 'white',
            disable: true
        },
        {
            belongs: ',',
            icons: <SiComma />,
            color: 'white',
            disable: true
        },
        {
            belongs: 'fraction',
            icons: <FaEquals />,
            color: 'white',
            disable: false
        }
    ]
    return (
        <>
            {buttons.map((element, index) => {
                return (
                    <div className={`calcu-icons ${element.disable ? 'disabled' : ''}`} key={element.belongs} onClick={!element.disable ? () => handleQuery(element.belongs) : undefined} style={{ color: element.disable ? 'green' : element.color, ...(element.belongs === 'fraction' && { backgroundColor: '#26ff26' }) }}>
                        {element.icons}
                    </div>
                )
            })}
        </>
    )
}

export default Fraction
