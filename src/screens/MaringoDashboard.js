import React from 'react';
import { User, Book, Headphones, Mic, PenTool, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const ProgressBar = ({ progress, color }) => (
  <div style={{
    width: '100%',
    height: '8px',
    backgroundColor: '#F0F0F0',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '8px'
  }}>
    <div style={{
      width: `${progress}%`,
      height: '100%',
      backgroundColor: color,
      borderRadius: '4px',
      transition: 'width 0.3s ease'
    }} />
  </div>
);

const CourseCard = ({ title, progress, color, icon: Icon, onPress }) => (
  <div 
    style={{
      backgroundColor: color,
      borderRadius: '16px',
      padding: '20px',
      flex: 1,
      margin: '6px',
      minHeight: '120px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      transition: 'transform 0.2s ease, boxShadow 0.2s ease'
    }}
    onClick={onPress}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    }}
  >
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <h3 style={{
          fontSize: '16px',
          fontWeight: '600',
          color: '#2C3E50',
          margin: '0 0 4px 0'
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '14px',
          color: '#7B8794',
          margin: '0',
          fontWeight: '500'
        }}>
          {progress}% complete
        </p>
      </div>
      <Icon size={24} color="#2C3E50" style={{ opacity: 0.7 }} />
    </div>
    
    <ProgressBar progress={progress} color="#2C3E50" />
  </div>
);

export default function MaringoDashboard() {
  const userName = "Alex";
  const navigate = useNavigate(); // Bu satırı ekle
  const courseData = [
    { title: "Reading", progress: 75, color: "#FFE5E5", icon: Book },
    { title: "Listening", progress: 60, color: "#E5F3FF", icon: Headphones },
    { title: "Speaking", progress: 45, color: "#E5FFE5", icon: Mic },
    { title: "Grammar", progress: 80, color: "#FFF0E5", icon: PenTool }
  ];

  // Kodun başında, MaringoDashboard fonksiyonunun içinde
const handleCoursePress = (course) => {
  if (course === 'Grammar') {
    navigate('/quiz'); // 'Grammar' kursuna basıldığında '/quiz' yoluna git
  } else {
    alert(`Opening ${course} course!`);
  }
};

  const handleTodaysChallenge = () => {
    alert("Starting today's challenge! 🎯");
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#FFFFFF',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      maxWidth: '400px',
      margin: '0 auto',
      boxShadow: '0 0 20px rgba(0,0,0,0.1)'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px 16px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #F0F0F0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px'
        }}>
          <div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#2C3E50',
              margin: '0 0 4px 0'
            }}>
              Welcome back!
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#7B8794',
              margin: '0',
              fontWeight: '400'
            }}>
              Ready to learn, {userName}?
            </p>
          </div>
          
          {/* User Avatar */}
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#3A86FF',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={24} color="white" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '24px' }}>
        {/* Today's Challenge Card */}
        <div style={{
          backgroundColor: '#3A86FF',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '32px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '80px',
            height: '80px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '50%'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '100px',
            height: '100px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: '50%'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{
              fontSize: '22px',
              fontWeight: '700',
              margin: '0 0 8px 0'
            }}>
              Today's Challenge
            </h2>
            <p style={{
              fontSize: '16px',
              opacity: 0.9,
              margin: '0 0 20px 0',
              lineHeight: '1.4'
            }}>
              Complete 3 lessons to earn your daily streak! 🔥
            </p>
            
            <button
              onClick={handleTodaysChallenge}
              style={{
                backgroundColor: 'white',
                color: '#3A86FF',
                border: 'none',
                borderRadius: '25px',
                padding: '12px 32px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'transform 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              <Play size={18} />
              Start
            </button>
          </div>
        </div>

        {/* Course Options */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#2C3E50',
            margin: '0 0 16px 0'
          }}>
            Your Progress
          </h3>
          
          {/* Course Cards Grid */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            margin: '-6px'
          }}>
            {courseData.map((course, index) => (
              <div key={course.title} style={{ width: '50%' }}>
                <CourseCard
                  title={course.title}
                  progress={course.progress}
                  color={course.color}
                  icon={course.icon}
                  onPress={() => handleCoursePress(course.title)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{
          backgroundColor: '#F8F9FA',
          borderRadius: '16px',
          padding: '20px',
          marginTop: '24px'
        }}>
          <h4 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#2C3E50',
            margin: '0 0 12px 0'
          }}>
            This Week
          </h4>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#3A86FF',
                margin: '0 0 4px 0'
              }}>
                7
              </p>
              <p style={{
                fontSize: '12px',
                color: '#7B8794',
                margin: '0'
              }}>
                Days streak
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#3A86FF',
                margin: '0 0 4px 0'
              }}>
                45
              </p>
              <p style={{
                fontSize: '12px',
                color: '#7B8794',
                margin: '0'
              }}>
                Minutes
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#3A86FF',
                margin: '0 0 4px 0'
              }}>
                18
              </p>
              <p style={{
                fontSize: '12px',
                color: '#7B8794',
                margin: '0'
              }}>
                Lessons
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}