import { useState } from "react";


function BurnSummary({ exercise, duration, caloriesPerMinute }) {
const totalBurn = duration * caloriesPerMinute;

return (
<div style={styles.card}>
<h3 style={styles.cardTitle}>
🔥 Workout Summary
</h3>
<p style={styles.subTitle}>Calories burned details</p>

<div style={styles.resultBox}>
{exercise && <p style={styles.exercise}>🏃 {exercise}</p>}
<p style={styles.totalLabel}>Total Burn:</p>
<h2 style={styles.totalValue}>{totalBurn.toFixed(2)} cal</h2>
</div>
</div>
);
}


function WorkoutForm({ onUpdate, onClear }) {
const [exercise, setExercise] = useState("");
const [duration, setDuration] = useState("");
const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

const update = (ex, dur, cal) => {
onUpdate(ex, Number(dur), Number(cal));
};

const clearLog = () => {
setExercise("");
setDuration("");
setCaloriesPerMinute("");
onClear();
};

return (
<div style={styles.card}>
<h3 style={styles.cardTitle}>
🏋️ Workout Details
</h3>

<label style={styles.label}>📝 Exercise Name</label>
<input
type="text"
placeholder="e.g. Running, Cycling"
value={exercise}
onChange={(e) => {
setExercise(e.target.value);
update(e.target.value, duration, caloriesPerMinute);
}}
style={styles.input}
/>

<label style={styles.label}>⏱ Duration (Minutes)</label>
<input
type="number"
placeholder="Enter duration"
value={duration}
onChange={(e) => {
setDuration(e.target.value);
update(exercise, e.target.value, caloriesPerMinute);
}}
style={styles.input}
/>

<label style={styles.label}>🔥 Calories Per Minute</label>
<input
type="number"
placeholder="Enter calories per minute"
value={caloriesPerMinute}
onChange={(e) => {
setCaloriesPerMinute(e.target.value);
update(exercise, duration, e.target.value);
}}
style={styles.input}
/>

<button onClick={clearLog} style={styles.clearBtn}>
🧹 Clear Log
</button>
</div>
);
}


export default function App() {
const [exercise, setExercise] = useState("");
const [duration, setDuration] = useState(0);
const [caloriesPerMinute, setCaloriesPerMinute] = useState(0);

return (
<div style={styles.container}>
<h1>Workout Tracker</h1>
<p>Enter workout details to calculate calories burned</p>

<div style={styles.layout}>
<WorkoutForm
onUpdate={(ex, dur, cal) => {
setExercise(ex);
setDuration(dur);
setCaloriesPerMinute(cal);
}}
onClear={() => {
setExercise("");
setDuration(0);
setCaloriesPerMinute(0);
}}
/>

<BurnSummary
exercise={exercise}
duration={duration}
caloriesPerMinute={caloriesPerMinute}
/>
</div>
</div>
);
}


const styles = {
container: {
maxWidth: "900px",
margin: "40px auto",
textAlign: "center",
fontFamily: "Arial, sans-serif",
},
layout: {
display: "flex",
justifyContent: "center",
gap: "30px",
marginTop: "30px",
flexWrap: "wrap",
},
card: {
width: "320px",
padding: "40px",
background: "#6ca8d6",
borderRadius: "12px",
boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
textAlign: "left",
},
cardTitle: {
textAlign: "center",
marginBottom: "5px",
},
subTitle: {
textAlign: "center",
fontSize: "13px",
marginBottom: "15px",
color: "#555",
},
label: {
fontSize: "14px",
marginBottom: "5px",
display: "block",
},
input: {
width: "100%",
padding: "10px",
marginBottom: "15px",
borderRadius: "8px",
border: "1px solid #b3daff",
},
clearBtn: {
width: "100%",
padding: "10px",
borderRadius: "8px",
border: "none",
background: "#b3daff",
cursor: "pointer",
fontWeight: "bold",
},
resultBox: {
background: "#314c61",
padding: "15px",
borderRadius: "10px",
textAlign: "center",
},
exercise: {
fontWeight: "bold",
marginBottom: "10px",
},
totalLabel: {
marginBottom: "5px",
},
totalValue: {
margin: 0,
fontSize: "26px",
},
};