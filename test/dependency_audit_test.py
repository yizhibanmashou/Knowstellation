import sys
import unittest

sys.path.insert(0, "scripts")

from audit_dependency_graph import is_operator_pollution_symbol  # noqa: E402


class DependencyAuditTest(unittest.TestCase):
    def test_detects_operator_calls_without_rejecting_matrix_symbols(self):
        for symbol in (r"\mathrm{E}", r"\mathrm{Var}", r"\mathbf{Var}", "E", "Var", r"\Pr"):
            self.assertTrue(is_operator_pollution_symbol(symbol), symbol)

        for symbol in (r"\mathbf{P}", r"\boldsymbol{E}", "P", "P_{ij}", r"\mathbf{x}"):
            self.assertFalse(is_operator_pollution_symbol(symbol), symbol)

