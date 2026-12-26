const WHITE_SPACE = /[ \f\t\v]+/;
const NEWLINE = /\r?\n/;
const ANYTHING = /[^\r\n]+/;

module.exports = grammar({
  name: "iex",

  extras: ($) => [WHITE_SPACE],

  rules: {
    source: ($) => repeat(choice($.evaluation_block, NEWLINE)),

    evaluation_block: ($) =>
      prec.right(
        seq(
          alias($._default_prompt_line, $.prompt_line),
          repeat(alias($._cont_prompt_line, $.prompt_line)),
          // Output may start with blank lines.
          repeat(NEWLINE),
          optional($.result),
        ),
      ),

    _default_prompt_line: ($) => seq(alias(/iex(\([^\)\r\n]+\)\d*)?>/, $.prompt), optional($.expression)),

    _cont_prompt_line: ($) => seq(alias(/\.\.\.(\([^\)\r\n]+\)\d*)?>/, $.prompt), optional($.expression)),

    expression: ($) => prec.right(seq(ANYTHING, optional(NEWLINE))),

    result: ($) => prec.right(seq($._result_line, repeat(choice($._result_line, NEWLINE)))),

    _result_line: (_) => token(prec(-1, ANYTHING)),
  },
});
