import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  { 
    "student_id": 1, 
    "name": "Rahim", 
    "physics": 78, 
    "chemistry": 72, 
    "math": 85
  },
  { 
    "student_id": 2, 
    "name": "Karim", 
    "physics": 85, 
    "chemistry": 80, 
    "math": 88 
  },
  { 
    "student_id": 3, 
    "name": "Amina", 
    "physics": 92, 
    "chemistry": 90, 
    "math": 95 
  },
  { 
    "student_id": 4, 
    "name": "Jamal", 
    "physics": 67, 
    "chemistry": 70, 
    "math": 65 
  },
  { 
    "student_id": 5, 
    "name": "Sadia", 
    "physics": 88, 
    "chemistry": 84, 
    "math": 91 
    },
  { 
    "student_id": 6, 
    "name": "Hasan", 
    "physics": 74, 
    "chemistry": 76, 
    "math": 79 
    },
  { 
    "student_id": 7, 
    "name": "Nusrat", 
    "physics": 95, 
    "chemistry": 93, 
    "math": 97 
    },
  { 
    "student_id": 8, 
    "name": "Rafi", 
    "physics": 69, 
    "chemistry": 68, 
    "math": 72 
    },
  { 
    "student_id": 9, 
    "name": "Mim", 
    "physics": 81, 
    "chemistry": 79, 
    "math": 83 
    },
  { 
    "student_id": 10, 
    "name": "Tariq", 
    "physics": 90, 
    "chemistry": 87, 
    "math": 92 
    }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={1000} height={500} data={resultData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis ></YAxis>
                <Line dataKey="math"></Line>
                <Line dataKey={'chemistry'} stroke='red'></Line>
                <Line dataKey={'physics'} stroke='green'></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;