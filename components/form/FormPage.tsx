"use client";
import React, { useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Formy from "@/components/form/Formy";
import FakeDocument from '@/components/fake_document/FakeDocument';
import useFormState from '@/app/form/useFormState';
import { useScroll } from './ScrollContext';

const FormPage: React.FC = () => {
  const formState = useFormState();
  const { formStage, documentProgress, questionsRemaining, handleAnimationComplete, getResults } = formState;
  const results = getResults();
  const { formRef } = useScroll();

  const memoizedFakeDocument = useMemo(() => (
    <FakeDocument
      formStage={formStage}
      progress={documentProgress}
      questionsRemaining={questionsRemaining}
      results={results}
      onAnimationComplete={handleAnimationComplete}
    />
  ), [documentProgress, formStage, questionsRemaining, results, handleAnimationComplete]);
  return (
    <div
      ref={formRef}
      className="px-4 pb-20 pt-2 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative flex h-full flex-col gap-6 lg:flex-row">
          <AnimatePresence>
            {formStage === 'form' && (
              <motion.div
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="flex-1 lg:w-1/2 relative"
              >
                {/* Formy renders its own Card. Wrapping it in a second one
                    stacked two bordered surfaces and two sets of padding on top
                    of each other, so this is just a positioning wrapper now. */}
                <Formy formState={formState} />
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            key="fakeDocument"
            className={`flex-1 w-full h-full ${
              formStage === 'results'
                ? ''
                : 'lg:w-1/2 md:overflow-hidden overflow-y-scroll max-h-[600px] lg:max-h-none'
            }`}
            animate={{
              width: '100%',
            }}
            transition={{ duration: 0.5 }}
          >
            {memoizedFakeDocument}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FormPage;