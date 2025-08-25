// src/pages/CategoryPage.jsx
import React, { useEffect, useState } from "react";
import { getPoliciesByCategory } from "@/services/policyService";
import PolicyCard from "@/components/PolicyCard";

export default function CategoryPage({ category }) {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    if (!category) return;
    const fetchPolicies = async () => {
      try {
        const data = await getPoliciesByCategory(category);
        setPolicies(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(`${category} 정책 로드 실패`, e);
        setPolicies([]);
      }
    };
    fetchPolicies();
  }, [category]);

  return (
    <>
      <div className="category-header">
        <div className="sort-box">
          <span>최신순</span>
        </div>
      </div>
      <div className="policy-grid">
        {policies.map((policy, index) => (
          <PolicyCard
            key={policy.policy_id ?? `${policy.title}-${index}`}
            id={policy.policy_id}
            title={policy.title}
            description={policy.description}
            category={policy.category}
          />
        ))}
      </div>
    </>
  );
}
