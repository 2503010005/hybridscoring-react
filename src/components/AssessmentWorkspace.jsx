import React from 'react';
import { CourseContextCard } from './CourseContextCard';
import { QuestionCard } from './QuestionCard';
import { ReferenceCard } from './ReferenceCard';
import { StudentAnswerCard } from './StudentAnswerCard';

export const AssessmentWorkspace = () => {
  return (
    <div className="flex flex-col gap-5 h-full">
      <CourseContextCard />
      <QuestionCard />
      <ReferenceCard />
      <StudentAnswerCard />
    </div>
  );
};