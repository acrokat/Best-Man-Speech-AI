import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Plus } from 'lucide-react';

// One canonical option row for radio and checkbox questions: a bordered
// surface that tints Twilight Blue once chosen, so the selected answer is
// obvious without spending amber on it.
const OPTION_ROW =
  'flex w-full cursor-pointer items-center gap-3 rounded-lg border border-border/60 bg-background/30 p-3 text-base transition-colors hover:border-primary/40 hover:bg-muted/60 [&:has([data-state=checked])]:border-primary/50 [&:has([data-state=checked])]:bg-twilight/20';

interface AnswerInputProps {
  type: 'text' | 'textarea' | 'radio' | 'checkbox';
  options?: string[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  label?: string;
  required?: boolean;
  error?: string;
  allowCustom?: boolean;
  placeholder?: string;
  fieldRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  autoCapitalize?: 'none' | 'sentences' | 'words';
  autoComplete?: string;
  isLastStep?: boolean;
}

const AnswerInput: React.FC<AnswerInputProps> = ({
  type,
  options,
  value,
  onChange,
  label,
  required = false,
  error,
  allowCustom = false,
  placeholder,
  fieldRef,
  autoCapitalize,
  autoComplete,
  isLastStep = false
}) => {
  const [customOption, setCustomOption] = useState('');
  const [customOptions, setCustomOptions] = useState<string[]>([]);

  // The question text is the only accessible name these controls have — the
  // visible question is a sibling heading, not a <label>. Without this the
  // inputs are anonymous to screen readers and browsing agents.
  const errorId = 'answer-error';
  const a11y = {
    'aria-label': label,
    'aria-required': required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } }
  };

  const handleCustomOptionAdd = () => {
    if (customOption && !customOptions.includes(customOption)) {
      setCustomOptions([...customOptions, customOption]);
      onChange([...(value as string[]), customOption]);
      setCustomOption('');
    }
  };

  const renderInput = () => {
    switch (type) {
      case 'text':
        return (
          <Input
            {...a11y}
            // Lets the page-level CTAs find and focus the field without having
            // to thread a ref up through the form. Only typed fields carry it:
            // focusing a radio or checkbox would pop the keyboard for nothing.
            data-answer-field
            ref={fieldRef as React.RefObject<HTMLInputElement>}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete}
            autoCorrect="off"
            // Labels the phone's return key "next"/"go" instead of a generic
            // newline arrow. The window-level Enter handler does the advancing.
            enterKeyHint={isLastStep ? 'go' : 'next'}
          />
        );
      case 'textarea':
        return (
          <Textarea
            {...a11y}
            data-answer-field
            ref={fieldRef as React.RefObject<HTMLTextAreaElement>}
            value={value as string}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoCapitalize={autoCapitalize ?? 'sentences'}
            // No enterKeyHint here: Enter has to stay a newline in a textarea,
            // and promising "next" on the key would be a lie.
            className="resize-none"
            rows={4}
          />
        );
      case 'radio':
        return (
          <RadioGroup aria-label={label} value={value as string} onValueChange={onChange} className="space-y-2">
            {options?.map((option, index) => (
              <label
                key={index}
                htmlFor={`option-${index}`}
                className={OPTION_ROW}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <span className="text-foreground">{option}</span>
              </label>
            ))}
          </RadioGroup>
        );
      case 'checkbox':
        return (
          <div className="space-y-2" role="group" aria-label={label}>
            {options?.concat(customOptions).map((option, index) => (
              <label
                key={index}
                htmlFor={`option-${index}`}
                className={OPTION_ROW}
              >
                <Checkbox
                  id={`option-${index}`}
                  checked={(value as string[]).includes(option)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      onChange([...(value as string[]), option]);
                    } else {
                      onChange((value as string[]).filter(item => item !== option));
                    }
                  }}
                />
                <span className="text-foreground">{option}</span>
              </label>
            ))}
            {allowCustom && (
              <div className="mt-2">
                <div className="flex items-center space-x-2">
                  <Input
                    aria-label="Add another option"
                    value={customOption}
                    onChange={(e) => setCustomOption(e.target.value)}
                    placeholder="Add another"
                    className="flex-grow"
                  />
                  <Button
                    type="button"
                    size="icon"
                    aria-label="Add option"
                    onClick={handleCustomOptionAdd}
                    className="shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={inputVariants}
      className="space-y-2"
    >

      {renderInput()}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-destructive text-sm mt-1 flex items-center"
          >
            <AlertCircle className="w-4 h-4 mr-1" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AnswerInput;