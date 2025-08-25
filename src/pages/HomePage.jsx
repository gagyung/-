// src/pages/HomePage.jsx (디버깅용)

import React, { useState, useEffect } from 'react';
import PolicyCard from '../components/PolicyCard';
import { getPopularPolicies } from '../services/policyService';
import mainImg from '../assets/main.png';

function PopularPolicies() {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const data = await getPopularPolicies();

        // 👇 API가 보내준 원본 데이터가 무엇인지 확인하는 가장 중요한 부분입니다.
        console.log('API에서 받은 원본 데이터:', data); 

        if (Array.isArray(data)) {
          setPolicies(data.slice(0, 3));
        }
      } catch (err) {
        console.error('[PopularPolicies] API 호출 에러:', err); 
      }
    };
    fetchPopular();
  }, []);

  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">다른 사람들은<br />이런 정책을 보고 있어요!</h1>
        <img className="hero-img" src={mainImg} alt="main" />
      </div>
      <div className="hero-right">
        {policies.length > 0 ? (
          policies.map(policy => 
            <PolicyCard 
              key={policy.policy_id} // 이 부분은 잠시 틀려도 괜찮습니다.
              id={policy.policy_id}
              title={policy.title}
              description={policy.description}
              category={policy.category}
            />
          )
        ) : (
          <p>인기 정책을 불러오는 중...</p>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  return <PopularPolicies />;
}