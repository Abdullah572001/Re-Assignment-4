function  waitingTime(waitingTimes  , serialNumber) {
   
    if (!Array.isArray(waitingTimes) || typeof serialNumber !== 'number') {
        return 'Invalid Input';
    }

    let totalTime = 0;
    for (const time of waitingTimes) {
        totalTime += time;
    }

    const avgTime = totalTime / waitingTimes.length;

    const before = serialNumber - 1;

    const remainingPepole = before - waitingTimes.length;

    const remainingTime = Math.round(avgTime) * remainingPepole;

    return remainingTime;
}


console.log(waitingTime(7 , 10));
