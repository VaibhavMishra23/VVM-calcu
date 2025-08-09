import React, { useState } from 'react'
import { evaluate, fraction } from "mathjs";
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
import { LuDot } from "react-icons/lu";
import Lcm from './Lcm';
import Fraction from './Fraction';


function DisplayIcons() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState('');
    const [open, setOpen] = useState(true);
    const [mode, setMode] = useState('normal');
    const buttons = [
        {
            belongs: 'clear',
            icons: <FaC />,
            color: 'maroon'
        },
        {
            belongs: 'bracket',
            icons: <PiBracketsRound />,
            color: '#26ff26'
        },
        {
            belongs: 'add',
            icons: <FaPlus />,
            color: '#26ff26'
        },
        {
            belongs: 'erase',
            icons: <BsFillBackspaceFill />,
            color: '#26ff26'
        },
        {
            belongs: '7',
            icons: <RiNumber7 />,
            color: 'white'
        },
        {
            belongs: '8',
            icons: <RiNumber8 />,
            color: 'white'
        },
        {
            belongs: '9',
            icons: <RiNumber9 />,
            color: 'white'
        },
        {
            belongs: 'minus',
            icons: <FaMinus />,
            color: '#26ff26'
        },
        {
            belongs: '4',
            icons: <RiNumber4 />,
            color: 'white'
        },
        {
            belongs: '5',
            icons: <RiNumber5 />,
            color: 'white'
        },
        {
            belongs: '6',
            icons: <RiNumber6 />,
            color: 'white'
        },
        {
            belongs: 'multiply',
            icons: <FiX />,
            color: '#26ff26'
        },
        {
            belongs: '1',
            icons: <RiNumber1 />,
            color: 'white'
        },
        {
            belongs: '2',
            icons: <RiNumber2 />,
            color: 'white'
        },
        {
            belongs: '3',
            icons: <RiNumber3 />,
            color: 'white'
        },
        {
            belongs: 'divide',
            icons: <FaDivide />,
            color: '#26ff26'
        },
        {
            belongs: 'modulo',
            icons: <TbPercentage />,
            color: '#26ff26'
        },
        {
            belongs: '0',
            icons: <Fa0 />,
            color: 'white'
        },
        {
            belongs: '.',
            icons: <LuDot />,
            color: 'white'
        },
        {
            belongs: '=',
            icons: <FaEquals />,
            color: 'white'
        }
    ]
    const handleAnswer = () => {
        try {
            const equation = query.replace(/X/g, "*");
            const result = evaluate(equation);
            setResult(result);
        } catch (error) {
            setResult("Err");
        }
    }
    const gcd = (a, b) =>{
        return b === 0 ? a : gcd(b, a % b);
    }

    const lcm = (a, b) =>{
        return Math.abs(a * b) / gcd(a, b);
    }

    const lcmOfArray = (arr)=> {
        return arr.reduce((acc, num) => lcm(acc, num));
    }

    const handleLCM = () => {
        let numbers = query.split(",").map(Number);
        let result = lcmOfArray(numbers);
        setResult(result);
    }
    const handleFraction = ()=>{
        if(query.split('/').length - 1 == 1){
            let eqn = query.split('/').map(Number);
            let numerator = eqn[0]%eqn[1];
            let middle = Math.floor(eqn[0]/eqn[1]);
            let ans = `N=${numerator},M=${middle},D=${eqn[1]}`;
            setResult(ans);
        }else{
            setResult("Err");
        }
    }
    const handleQuery = (key) => {
        let updateQuery = query;
        if (query[query.length - 1] == 'X' || query[query.length - 1] == '/' || query[query.length - 1] == '-' || query[query.length - 1] == '+' || query[query.length - 1] == '%' || query[query.length - 1]==',') {
            if (key == 'multiply' || key == 'divide' || key == 'minus' || key == 'add' || key == 'modulo' || key == ',') {
                return;
            }
        }
        if (key == 'multiply') {
            updateQuery = query + 'X';
        } else if (key == 'divide') {
            updateQuery = query + '/';
        } else if (key == 'minus') {
            updateQuery = query + '-';
        } else if (key == 'add') {
            updateQuery = query + '+';
        } else if (key == 'clear') {
            updateQuery = '';
            setResult('');
        } else if (key == 'erase') {
            updateQuery = query.slice(0, -1);
        } else if (key == 'bracket') {
            if (open) {
                updateQuery = query + '(';
            } else {
                updateQuery = query + ')';
            }
            setOpen(!open);
        } else if (key == '=') {
            handleAnswer();
        } else if (key == 'lcm') {
            handleLCM();
        }else if(key == 'fraction'){
            handleFraction();
        }
        else if (key == 'modulo') {
            updateQuery = query + '%';
        }
        else {
            updateQuery = query + key;
        }
        setQuery(updateQuery);
    }
    return (
        <div className='main-container'>
            <div className='content-box'>
                {/* multi modes */}
                <div id='modes'>
                    <div className='option' style={{ ...(mode === 'normal' && { backgroundColor: '#6ece6eff' }) }} onClick={() => setMode('normal')}>
                        Normal
                    </div>
                    <div className='option' style={{ ...(mode === 'lcm' && { backgroundColor: '#6ece6eff' }) }} onClick={() => setMode('lcm')}>
                        LCM
                    </div>
                    <div className='option' style={{ ...(mode === 'fraction' && { backgroundColor: '#6ece6eff' }) }} onClick={() => setMode('fraction')}>
                        Fraction
                    </div>
                </div>
                {/* jo type karo vo yaha dikhega space-15%*/}
                <div id='displayer'>
                    <div className='display'>
                        {query}
                    </div>
                </div>
                {/* result of the query space-15%*/}
                <div id='result'>
                    {result}
                </div>
                {/* keypad space-70%*/}
                <div id='keypad'>
                    {mode == 'normal' ? buttons.map((element, index) => {
                        return (
                            <div className='calcu-icons' key={element.belongs} onClick={() => handleQuery(element.belongs)} style={{ color: element.color, ...(element.belongs === '=' && { backgroundColor: '#26ff26' }) }}>
                                {element.icons}
                            </div>
                        )
                    }) : mode=='lcm' ? <Lcm handleQuery={handleQuery} />: <Fraction handleQuery={handleQuery}/>
                }
                </div>
            </div>
        </div>
    )
}

export default DisplayIcons
