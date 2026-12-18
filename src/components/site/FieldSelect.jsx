import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EMPTY = "__empty";

export function FieldSelect({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select",
  emptyLabel,
}) {
  return (
    <Select
      value={value || (emptyLabel ? EMPTY : undefined)}
      onValueChange={(next) => onValueChange(next === EMPTY ? "" : next)}
    >
      <SelectTrigger
        id={id}
        className="h-auto min-h-[46px] w-full rounded-[2px] border-input bg-background px-4 py-3 text-[0.95rem] font-normal text-foreground shadow-none"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-[2px] border-border bg-popover text-popover-foreground">
        {emptyLabel ? <SelectItem value={EMPTY}>{emptyLabel}</SelectItem> : null}
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-[0.95rem]">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}