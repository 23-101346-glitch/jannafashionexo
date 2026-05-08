import React from 'react';
import './sch.css';
import Schdate from './schdate';

const groupByDate = (data) => {
  return data.reduce((acc, item) => {
    if (!acc[item.date]) {
      acc[item.date] = {
        day: item.day,
        events: []
      };
    }

    acc[item.date].events.push(item);
    return acc;
  }, {});
};

const Shc = ({ data }) => {
  const groupedSchedule = groupByDate(data || []);

  return (
    <>
      {Object.entries(groupedSchedule).map(([date, details]) => (
        <div className="schdiv re" key={date}>
          <div className="schd2">
            <div className="scht">
              <h4>{date}</h4>
              <p className="wed">{details.day}</p>
            </div>

            <div className="scchdiv">
              {details.events.map((event) => (
                <Schdate
                  key={event.id}
                  schdate={event.time}
                  n1={event.designer}
                  n2={event.collection}
                  placetext={event.location}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Shc;